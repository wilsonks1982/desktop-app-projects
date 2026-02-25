/* eslint-disable camelcase */
import { ofType, combineEpics } from 'redux-observable';
import { of, interval, EMPTY } from 'rxjs';
import bowser from 'bowser';
import { tap, ignoreElements, timestamp, map, switchMap, flatMap, pluck, filter, throttle, skip, distinctUntilChanged, first } from 'rxjs/operators';
import { propEq, equals } from 'ramda';
import qs from 'qs';

import { NO_MORE_BETS } from '../../../../constants/es';
import { LOW_BALANCE_DIALOG, DISCONNECTION_DIALOG } from '../../constants/dialog';
import { ERROR_SHOW, VIDEO_ERROR, NO_BALANCE, DISCONNECT_SHOW, AUTO_ADJUST, GAME_LOADING, GAME_LOADED, HOME_CLICK, PLAYER_DETAILED_HISTORY_CLICK, CASHIER_CLICK, CHANGE_LANGUAGE, HIDE_OTHERS_CHAT, GAME_SOUNDS, GAME_VOLUME, OPEN_MINI_LOBBY, OPEN_MINI_LOBBY_TABLE, TOGGLE_TIPS, SEND_TIP, BET_ACTION_REBET, BET_ACTION_DOUBLE, BET_ACTION_UNDO, BET_ACTION_CLEAR, SELECT_CHIP, LAST_BET_ACTION, CHANGE_DEFAULT_CHIP, OPEN_TABLE, BET_ACTION_REQUEST, BACKGROUND_MUSIC, REFERRER_URLS_TO_IGNORE, DIRECT_LINK } from '../../constants/analytics';
import { definitionsSelector, tableIdSelector, roundStatusSelector, userSelector, currentLanguageSelector, isChatMutedSelector, gameSoundsSelector, volumeSelector, validatedChipsSelector, selectedChipSelector, minBetSelector, showTipsSelector, roundSelector, limitIdSelector, gameSelector, totalBetSelector, gameIdSelector, backgroundMusicSoundSelector } from '../../selectors';
import { initialDataSelector } from '../../selectors/analytics';
import { getInitialChip } from '../auth/utils';



import { analyticsPush } from '../../slices/analyticsSlice';
import { roundSet } from '../../slices/roundSlice';
import { selectChipSet } from '../../slices/gameSlice';
import { configRequest } from '../../slices/configSlice';
import { socketSuccess } from '../../slices/socketSlice';
import { errorSet } from '../../slices/errorSlice';
import { videoDisconnect, videoError, videoFailure } from '../../slices/videoSlice';
import { dialogAdd } from '../../slices/dialogSlice';
import { notificationAdd } from '../../slices/notificationSlice';
import { cashierRequest, homeRequest, menuSet } from '../../slices/menuSlice';
import { RoundDetailsSuccess } from '../../slices/playerHistorySlice';
import { localeChange } from '../../slices/localeSlice';
import { musicToggle, soundToggle, volumeSet } from '../../slices/mediaSlice';
import { lobbyNavigate, lobbyOpen } from '../../slices/lobbySlice';
import { tipsReset, tipsSend, tipsSuccess, tipsToggleSuccess } from '../../slices/tipsSlice';
import { chatMuteToggle } from '../../slices/chatSlice';

const isHandheld = bowser.mobile || bowser.tablet;


const pageURL = window.location.href;

const initalDataEpic = (action$, state$) => action$.pipe(
    ofType(configRequest),
    timestamp(),
    switchMap(
      ({ timestamp: start }) =>
        action$.pipe(
          ofType(socketSuccess),
          timestamp(),
          map(({ timestamp: end }) => ({ start, end }))
        )
    ),
    flatMap(({ start, end }) => {
      const state = state$.value;
      const user = userSelector(state);
      const tableId = tableIdSelector(state);
      const gameId = gameIdSelector(state);
      const { operatorId, clientId } = user;
      const { name } = gameSelector(state);


      const actions = [
        analyticsPush(initialDataSelector(state)),
        analyticsPush({event: GAME_LOADED,
          clientId,
          tableId,
          operatorId,
          loadingTime: Math.floor((end - start) / 1000),
          name,
          pageURL
        }),
        analyticsPush({event: OPEN_TABLE,
          clientId,
          tableId,
          operatorId,
          gameId,
          referrer: document.referrer
        })];
      const shouldLogDirectLink = !REFERRER_URLS_TO_IGNORE.find(url => document.referrer.includes(url));
      shouldLogDirectLink && actions.push(analyticsPush({event: DIRECT_LINK,
        clientId,
        tableId,
        operatorId,
        gameId,
        referrer: document.referrer
      }));


      return of(...actions);
    }
    ));


const gameLoadingEpic = action$ => action$.pipe(
  ofType(configRequest), 
  map(() => analyticsPush({event: GAME_LOADING, 
    tableId: Number(qs.parse(location.search, {ignoreQueryPrefix: true}).table_id)})));

const fatalErrorEpic = action$ => action$.pipe(
    ofType(errorSet), 
    pluck('payload'), 
    map(({code,message,error,label,title,description} = {}) => 
      analyticsPush({event: ERROR_SHOW,
        error_id: code, 
        error_name: message || error || label || title || description})));

const videoErrorEpic = action$ => action$.pipe(
  ofType(videoFailure, videoError, videoDisconnect), 
  pluck('payload'), 
  filter(payload => payload && payload.reason !== 'normal' && payload.code !== 1007), 
  map(({code,message,error,label,title,description} = {}) => 
    analyticsPush({event: VIDEO_ERROR,
                  error_id: code,
                  error_name: message || error || label || title || description})));

const lowBalanceEpic = (action$, state$) => action$.pipe(
  ofType(dialogAdd), 
  pluck('payload'), 
  filter(propEq('name', LOW_BALANCE_DIALOG)), 
  map(() => analyticsPush({event: NO_BALANCE,
                          error_name: NO_BALANCE,
                          table_id: tableIdSelector(state$.value),
                          stage: roundStatusSelector(state$.value)})));

const disconnectionEpic = action$ => action$.pipe(
  ofType(dialogAdd), 
  pluck('payload'), 
  filter(propEq('name', DISCONNECTION_DIALOG)), 
  map(() => analyticsPush({event: DISCONNECT_SHOW,
                          event_name: DISCONNECT_SHOW})));

const autoAdjustEpic = (action$, state$) => action$.pipe(
  ofType(notificationAdd), 
  pluck('payload'), 
  filter(payload => payload && payload.autoAdjust), 
  map(({event_name}) => analyticsPush({event: AUTO_ADJUST,
                                      message: event_name,
                                      tableId: tableIdSelector(state$.value)})));

const analyticsPushEpic = (action$, state$) => action$.pipe(
  ofType(analyticsPush), 
  filter(() => {
    const {ENABLE_OUTGOING_CALLS = true} = definitionsSelector(state$.value) || {};
    return ENABLE_OUTGOING_CALLS;
  }), 
  pluck('payload'), 
  tap(({created_at,local_time,...payload}) => {
    const state = state$.value;
    const user = userSelector(state);
    const {operatorId,uid} = user;
    const {gameId} = gameSelector(state);

    payload.operatorId = operatorId;
    payload.playerId = uid;
    payload.gameTypeId = gameId;
    const date = new Date();
    payload.created_at = created_at || date.toUTCString();
    payload.local_time = local_time || date.toString();
    window.dataLayer && window.dataLayer.push(payload);
  }), 
  ignoreElements());

  /**
 * Send event when clicking the menu home button
 * and redirecting successfully
 */

const homeClickEventEpic = action$ => action$.pipe(
  ofType(homeRequest), 
  throttle(() => interval(1000)), 
  map(() => analyticsPush({event: HOME_CLICK})));
/**
 * Send event when successfully opening the detailed player history
 */


const detailedHistoryEpic = action$ => action$.pipe(
  ofType(RoundDetailsSuccess), 
  map(() => analyticsPush({event: PLAYER_DETAILED_HISTORY_CLICK})));

const cashierClickEpic = action$ => action$.pipe(
  ofType(cashierRequest), 
  pluck('payload'), 
  map(({source}) => analyticsPush({event: CASHIER_CLICK,source})));

const localeChangeEpic = (action$, state$) => action$.pipe(
  ofType(localeChange), 
  pluck('payload'), 
  map(({code}) => {
  const previous = currentLanguageSelector(state$.value).code;
  return analyticsPush({event: CHANGE_LANGUAGE,previous,current: code});}));

const hideOthersChatToggleEpic = (action$, state$) => action$.pipe(
  ofType(chatMuteToggle), 
  map(() => analyticsPush({event: HIDE_OTHERS_CHAT,
  value: isChatMutedSelector(state$.value)})));

const gameSoundEpic = (action$, state$) => 
  action$.pipe(
    ofType(soundToggle), 
    map(() => analyticsPush({event: GAME_SOUNDS,value: gameSoundsSelector(state$.value)})));

const backgroundMusicEpic = (action$, state$) => 
  action$.pipe(
    ofType(musicToggle), 
    map(() => analyticsPush({event: BACKGROUND_MUSIC,value: backgroundMusicSoundSelector(state$.value)})));

const gameVolumeEpic = (action$, state$) => 
  action$.pipe(
    ofType(volumeSet), // Skipping the first `volume.set` because of the AutoUnmute on click
    skip(1), 
    throttle(() => interval(1000)), 
    map(() => analyticsPush({event: GAME_VOLUME, value: volumeSelector(state$.value).value})));

const openMiniLobbyEpic = action$ => 
  action$.pipe(
    ofType(lobbyToggle), 
    timestamp(), 
    switchMap(({timestamp: start}) => 
      action$.pipe(
        ofType(lobbyOpen), 
        timestamp(), 
        map(({timestamp: end}) => ({start,end})))), 
    map(({start,end}) => analyticsPush({event: OPEN_MINI_LOBBY, duration: end - start})));

const openMiniLobbyTableEpic = (action$, state$) => 
  action$.pipe(
    ofType(lobbyNavigate), 
    pluck('payload'), 
    map(payload => analyticsPush({event: OPEN_MINI_LOBBY_TABLE, previous: tableIdSelector(state$.value),current: +payload.table.id})));

const desktopToggleTipsEpic = action$ => 
  action$.pipe(
    ofType(menuSet), 
    pluck('payload'), 
    filter(({widget}) => widget.key && widget.key === 'tips'), 
    pluck('widget', 'drawer'), 
    distinctUntilChanged(), 
    map(open => analyticsPush({event: TOGGLE_TIPS,open})));

const mobileToggleTipsEpic = (action$, state$) => 
  action$.pipe(
    ofType(tipsToggleSuccess, tipsReset), 
    map(() => analyticsPush({event: TOGGLE_TIPS,open: showTipsSelector(state$.value)})));

const toggleTipsEpic = isHandheld ? mobileToggleTipsEpic : desktopToggleTipsEpic;

const sendTipEpic = action$ => 
  action$.pipe(
    ofType(tipsSend), 
    pluck('payload', 'tipValue'), 
    switchMap(tipValue => 
      action$.pipe(
        ofType(tipsSuccess), 
        map(() => analyticsPush({event: SEND_TIP,value: tipValue})))));

const betActionRebetEpic = action$ => 
  action$.pipe(
    ofType(bet.rebet), 
    map(() => analyticsPush({event: BET_ACTION_REBET})));

const betActionDoubleEpic = action$ => 
  action$.pipe(
    ofType(bet.double), 
    map(() => analyticsPush({event: BET_ACTION_DOUBLE})));

const betActionUndoEpic = action$ => 
  action$.pipe(
    ofType(history.pop), 
    map(() => analyticsPush({event: BET_ACTION_UNDO})));

const betActionClearEpic = action$ => 
  action$.pipe(
    ofType(bet.clear), 
    map(() => analyticsPush({event: BET_ACTION_CLEAR})));

function onChipChanged(event, state) {
  const currentChip = selectedChipSelector(state);
  const defaultChip = getInitialChip({
    chips: validatedChipsSelector(state),
    minBet: minBetSelector(state)
  });
  return analyticsPush({
    event,
    default: defaultChip.value,
    current: currentChip.value,
    tableId: tableIdSelector(state),
    limitId: limitIdSelector(state)
  });
}

const defaultChipChangedEpic = (action$, state$) =>
  action$.pipe(
    ofType(selectChipSet),
    filter(({ payload }) => {
      const defaultChip = getInitialChip({
        chips: validatedChipsSelector(state$.value),
        minBet: minBetSelector(state$.value)
      });
      return payload.value !== defaultChip.value;
    }),
    first(),
    map(() => onChipChanged(CHANGE_DEFAULT_CHIP, state$.value)));

const selectChipEpic = (action$, state$) =>
  action$.pipe(
    ofType(selectChipSet),
    skip(1),
    map(() => onChipChanged(SELECT_CHIP, state$.value)));


/**
 * Send last bet action event (bet, rebet, double, undo, clear)
 * Only send if there's an actionTime and a totalBet value
 * @event LAST_BET_ACTION
 * @totalTime - Total betting time
 * @actionTime - Timer in seconds when the action was taken
 * @tableId - Table id
 * @totalBet - Total bet amount
 */


const lastBetActionEpic = (action$, state$) => action$.pipe(
  ofType(bet.set, bet.rebet, bet.double, history.pop, bet.clear, bet.apply),
  switchMap(() => {
    const el = document.querySelector('[data-current-seconds]');
    const { totalTime } = roundSelector(state$.value);
    const tableId = tableIdSelector(state$.value);
    const actionTime = el ? +el.getAttribute('data-current-seconds') : null;
    if (actionTime == null) return EMPTY;
    return action$.pipe(
      ofType(roundSet),
      pluck('payload', 'roundStatus'),
      distinctUntilChanged(),
      filter(equals(NO_MORE_BETS)),
      first(),
      filter(() => totalBetSelector(state$.value) > 0),
      map(() => ({
        event: LAST_BET_ACTION,
        totalTime,
        actionTime,
        tableId,
        totalBet: totalBetSelector(state$.value)
      }))
    );
  }),
  map(analyticsPush));

const betActionRequestEpic = action$ =>
  action$.pipe(
    ofType(bet.set),
    map(() => analyticsPush({ event: BET_ACTION_REQUEST })));

export default combineEpics(
  initalDataEpic,
  fatalErrorEpic,
  videoErrorEpic,
  lowBalanceEpic,
  disconnectionEpic,
  autoAdjustEpic,
  analyticsPushEpic,
  gameLoadingEpic,
  homeClickEventEpic,
  detailedHistoryEpic,
  cashierClickEpic,
  localeChangeEpic,
  hideOthersChatToggleEpic,
  gameSoundEpic,
  backgroundMusicEpic,
  gameVolumeEpic,
  openMiniLobbyEpic,
  openMiniLobbyTableEpic,
  toggleTipsEpic,
  sendTipEpic,
  betActionRebetEpic,
  betActionDoubleEpic,
  betActionUndoEpic,
  betActionClearEpic,
  selectChipEpic,
  defaultChipChangedEpic,
  lastBetActionEpic,
  betActionRequestEpic
);