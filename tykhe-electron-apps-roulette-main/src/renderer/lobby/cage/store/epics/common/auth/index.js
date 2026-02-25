import bowser from 'bowser';
import { concat, of, from } from 'rxjs';
import { switchMap, flatMap, map, pluck, first, catchError, delay } from 'rxjs/operators';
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

// import { getGameParams } from '../../../util/epicsUtils'

//For production, these paramaters actually should be taken from the QueryString and filled
//Hardcoded now!
export const getGameParams = () => ({
  "operatorId": "20000181",
  "token": "ff1f8d33-333c-4b83-a64f-0414ed6a35cd",
  "game_id": "27",
  "table_id": "32100",
  "limit_id": "992712"
});

const gameName = window.REACT_APP_GAME_NAME;

import { gameSet } from '../../../slices/common/gameSlice';
import { authFailure, authRequest, authSuccess, configUpdate } from '../../../slices/common/configSlice';
import { userSet } from '../../../slices/common/userSlice';
import { tableSet } from '../../../slices/common/tableSlice';
import { lobbyPatch } from '../../../slices/common/lobbySlice';
import { roundSet } from '../../../slices/common/roundSlice';
import { errorSet } from '../../../slices/common/errorSlice';
import { settingsClear } from '../../../slices/common/settingsSlice';
import { socketRequest } from '../../../slices/common/socketSlice';


const authEpic = (action$, store$) => action$.pipe(
  ofType(authRequest),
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

    return concat(
      of(authSuccess()),
      of(socketRequest())
    );
  }), catchError(err => of(errorSet({
    code: 1,
    message: err.message || 'Game load failure',
    title: 'errors.game_load_failure_title',
    description: 'errors.game_load_failure_desc',
    actionLabel: 'general.go_back'
  }))));


export default authEpic;