import { combineEpics, ofType } from "redux-observable";
import { webSocket } from "rxjs/webSocket";
import { concat, EMPTY, interval, of, Subject, timer } from "rxjs";
import {
  catchError,
  mergeMap,
  pluck,
  switchMap,
  takeUntil,
  filter,
  map,
  tap,
  ignoreElements,
  mapTo,
  distinctUntilChanged
} from "rxjs/operators";
import qs from 'qs'

import { socketSubject } from "../../../streams";
import {
  INITIAL_DATA,
  CANCEL_LAST_CARD,
  CARD,
  CLEAR_ALL_CARDS,
  GAME_RESULT,
  PLACE_YOUR_BETS,
  WON_BETS,
  DATA_UPDATED,
  PLAYER_BET_LOST,
  PLAYER_BET_PLACED,
  PLAYER_BET_WON,
  DEPOSIT_REQ,
  DEPOSIT_SUCCESS,
  WITHDRAW_REQ,
  WITHDRAW_SUCCESS,
  PLAYER_CREATED,
  PLAYER_UPDATED,
  PLAYER_OFFLINE, 
  PLAYER_ONLINE, 
  PLAYER_LOCK, 
  PLAYER_UNLOCK, 
  PLAYER_LOCKED, 
  PLAYER_UNLOCKED, 
  SHUFFLE, 
  NO_MORE_BETS, 
  CARD_SQUEEZED, 
  PLACE_BET_INTENT_POOL
} from "../../../../constants/es/gameSocketMessages";

import handleErrors from './common/handleErrors';
import handleRoundStatus from './common/handleRoundStatus';

import { 
  socketClose, 
  socketFailure, 
  socketMessage as socketMsg, 
  socketRequest, 
  socketSend, 
  socketSuccess } from "../../slices/socketSlice";
import { errorSet } from "../../slices/errorSlice";



const openEvents = new Subject();
const closeEvents = new Subject();
const errorEvents = new Subject();
const SOCKET_PING_INTERVAL = 30000;



function socketMessageComparer(previous, current) {
  // We check for `PoolData` and `MessageType` only on current message
  // If previous message does not have `PoolData` and/or has a different `MessageType`
  // The update should go through
  if ((current === null || current === void 0 ? void 0 : current.MessageType) === PLACE_BET_INTENT_POOL && !isNil(current === null || current === void 0 ? void 0 : current.PoolData)) {
    return equals(previous === null || previous === void 0 ? void 0 : previous.PoolData, current.PoolData);
  }

  return false;
}
const updateStore = ({
  socketMessage,
  state
}) => handleErrors(socketMessage, state) || handleRoundStatus(socketMessage, state) || EMPTY;


const socketEpic = (action$, state$) =>
  action$.pipe(
    ofType(socketRequest),
    tap(() => console.log("socketEpic triggered...")),
    switchMap(() => {
      const {
        REACT_APP_WS_HOST = `${window.location.host}`,
        REACT_APP_WS_PATH,
      } = window

      const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
      // const url = `${protocol}//${REACT_APP_WS_HOST}${REACT_APP_WS_PATH}`
      const url = `${protocol}//${REACT_APP_WS_HOST}${REACT_APP_WS_PATH}?${qs.stringify(qs.parse(location.search, {ignoreQueryPrefix: true}))}`

      const initMessage = { MessageType: 'INITIALIZE_TOPPER' }

      const ws = webSocket({
        url,
        openObserver: openEvents,
        closeObserver: closeEvents,
        errorObserver: errorEvents,
      });

      ws.subscribe({
        next: (v) => socketSubject.next(v),
      });

      let errorSub = null;
      let closeSub = null;
      closeSub = closeEvents.subscribe(() => {
        closeSub && closeSub.unsubscribe();
        errorSub && errorSub.unsubscribe();
      });
      errorSub = errorEvents.subscribe(() => {
        closeSub && closeSub.unsubscribe();
        errorSub && errorSub.unsubscribe();
      });

      openEvents.subscribe(() => ws.next(initMessage));

      action$.pipe(
        ofType(socketSend),
        tap((message) => console.log(message)),
        pluck("payload")).subscribe({
          next: (data) => ws.next(data),
        });

      action$.pipe(
        ofType(socketSend, socketSuccess),
        switchMap(() => 
          interval(SOCKET_PING_INTERVAL).pipe(takeUntil(action$.pipe(ofType(socketRequest, socketFailure, socketClose))))
        )
      )
      .subscribe({
          next: () => ws.next && ws.next("PingMessage"),
      });

      return ws.pipe(
        distinctUntilChanged(socketMessageComparer), 
        mergeMap((socketMessage) =>
          concat( 
            updateStore({
              socketMessage,
              state: state$.value
            }),
            of(socketMsg(socketMessage))
          ) 
        ),
        takeUntil(
          action$.pipe(ofType(socketRequest, socketFailure, socketClose))
        ),
        catchError((error) => {
          return of(
            socketFailure({
              error: {
                message: error.message,
              },
            })
          );
        })
      )
    }),
    catchError((error) =>
      of(
        errorSet({
          code: 1,
          message: error.message,
          title: "errors.game_load_failure_title",
          description: "errors.game_load_failure_desc",
          actionLabel: "general.go_back",
        })
      )
    )
  );


export default combineEpics(
  socketEpic,
);