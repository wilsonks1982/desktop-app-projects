import bowser from 'bowser';
import { concat, of, from } from 'rxjs';
import { switchMap, flatMap, map, pluck, first, catchError, delay, tap } from 'rxjs/operators';
import { ofType } from 'redux-observable';
import { path } from 'ramda';
import { camelize } from 'humps';
import {
  getAuthParams,
  authenticate,
  pluckTable,
  pluckTables,
  pluckGroups,
  pluckWidgets,
  pluckLocale,
  pluckHome,
  pluckChat,
  pluckGeneral,
  pluckCashier,
  pluckAmountDisplay,
  pluckUserData,
  pluckGameTypeData,
  pluckGameResults,
  pluckWinnerList,
  pluckFilters,
  pluckBetsConfig,
  getInitialChip,
  pluckBjMaximumSeatsPerPLayer
} from './utils';

import { getGameParams } from '../../../util/epicsUtils'

const gameName = window.REACT_APP_GAME_NAME;

import { gameSet } from '../../slices/gameSlice';
import { authFailure, authRequest, authSuccess, configUpdate } from '../../slices/configSlice';
import { userSet } from '../../slices/userSlice';
import { tableSet } from '../../slices/tableSlice';
import { lobbyPatch } from '../../slices/lobbySlice';
import { roundSet } from '../../slices/roundSlice';
import { errorSet } from '../../slices/errorSlice';
import { settingsClear } from '../../slices/settingsSlice';


const authEpic = (action$, store$) => action$.pipe(
  ofType(authRequest),
  tap((data) => console.log("authEpic Triggered...") ),
  delay(1000),
  switchMap(() => store$.pipe(first(), pluck('config', 'authParams'))),
  map(getAuthParams),
  switchMap(ap => from(authenticate(ap))), flatMap(({
    result: data,
    error_code: errorCode,
    error_message: errorMessage
  }) => {
    if (bowser.samsungBrowser) {
      return of(errorSet({
        code: 1,
        message: 'Samsung browser is not supported',
        title: 'errors.samsung_browser_reject_title',
        description: 'errors.samsung_browser_reject_desc',
        actionLabel: 'general.go_back'
      }));
    }

    if (errorCode || errorMessage) {
      return of(authFailure({
        code: errorCode,
        message: errorMessage,
        label: errorMessage
      }));
    }

    const allTables = pluckTables(data);
    const tableData = pluckTable(data);
    const groups = pluckGroups(data);
    //limit_id in qs shall override if present
    // const limits = path(['limits', getGameParams().limit_id], tableData) || Object.values(tableData.limits)[0];
    const limits = Object.values(tableData.limits)[0];
    const minBet = path(['Min_Bet'], limits);
    const selectedChip = getInitialChip({
      chips: limits.chips,
      minBet
    });
    const widgets = pluckWidgets(data);
    const locale = pluckLocale(data);
    const home = pluckHome(data);
    const chat = pluckChat(data);
    const general = pluckGeneral(data);
    const cashier = pluckCashier(data);
    const format = pluckAmountDisplay(data);
    const gameResults = pluckGameResults(data);
    const winnerList = pluckWinnerList(data);
    const filters = pluckFilters(data);
    const bets = pluckBetsConfig(data);
    const maxNoOfSeatsPerPlayer = pluckBjMaximumSeatsPerPLayer(data);

    const gameData = (() => {
      try {
        return pluckGameTypeData(data);
      } catch (e) {
        return {};
      }
    })();

    return concat(
      of(configUpdate({
        widgets,
        locale,
        home,
        chat,
        general: {
          maxNoOfSeatsPerPlayer,
          ...general
        },
        cashier,
        format,
        [camelize(gameName)]: gameData,
        gameResults,
        winnerList,
        filters,
        bets
      })),
      of(userSet({ sessionStart: Date.now(), ...pluckUserData(data), uid: "?" })),
      of(tableSet(tableData)),
      of(lobbyPatch({ authTables: allTables, authGroups: groups })),
      of(gameSet({ selectedChip, limitId: limits.id })),
      of(authSuccess()),
      of(settingsClear()),
    );
  }), catchError(err => of(errorSet({
    code: 1,
    message: err.message || 'Game load failure',
    title: 'errors.game_load_failure_title',
    description: 'errors.game_load_failure_desc',
    actionLabel: 'general.go_back'
  }))));


export default authEpic;