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

  PLACE_BET_INTENT_POOL,
  ROUND_RESULT,
  TABLE_UPDATED
} from "../../../constants/socketMessages";

import handleGameTransactions from "./admin/handleGameTransactions";
import handleMoneyTransactionsHistory from "./admin/handleMoneyTransactionsHistory";
import handlePlayerTransactions from "./admin/handlePlayerTransactions";
import handlePlayerOperations from "./admin/handlePlayerOperations";
import handleConfigOperations from "./admin/handleConfigOperations";

import handleInitialData from "./andarbahar/handleInitialData";

import handleErrors from './common/handleErrors';

import { 
  socketClose, 
  socketFailure, 
  socketMessage as socketMsg, 
  socketRequest, 
  socketSend, 
  socketSuccess } from "../../slices/common/socketSlice";
import { errorSet } from "../../slices/common/errorSlice";
import { roundRecordsAdd } from "../../slices/admin/roundTransactionsSlice";


const openEvents = new Subject();
const closeEvents = new Subject();
const errorEvents = new Subject();
const SOCKET_PING_INTERVAL = 30000;


function initialDataEpic(action$, state$) {
  return action$.pipe(
    ofType(socketMsg),
    pluck('payload'),
    filter(({ MessageType, }) => MessageType === INITIAL_DATA),
    tap(payload => console.log({...payload})),
    mergeMap((socketMessage) => handleInitialData(socketMessage, state$.value))
  );
}

function MoneyTransactionsHistoryEpic(action$, state$) {
  return action$.pipe(
    ofType(socketMsg),
    pluck('payload'),
    filter(({ MessageType, }) => 
      (MessageType === DEPOSIT_REQ) || 
      (MessageType === DEPOSIT_SUCCESS) || 
      (MessageType === WITHDRAW_REQ) || 
      (MessageType === WITHDRAW_SUCCESS)
    ),
    tap((msg) => console.log(msg)),
    mergeMap((socketMessage) => handleMoneyTransactionsHistory(socketMessage, state$.value))
  );
}

function RoundTransactionsEpic(action$, state$) {
  return action$.pipe(
    ofType(socketMsg),
    pluck('payload'),
    filter(({ MessageType, }) => 
      (MessageType === ROUND_RESULT) 
    ),
    tap((msg) => console.log(msg)),
    mergeMap((socketMessage) => of(roundRecordsAdd(socketMessage)) )
  )
}

function GameTransactionsEpic(action$, state$) {
  return action$.pipe(
    ofType(socketMsg),
    pluck('payload'),
    filter(({ MessageType, }) => 
      (MessageType === PLAYER_BET_PLACED) || 
      (MessageType === PLAYER_BET_WON) || 
      (MessageType === PLAYER_BET_LOST)),
    tap((msg) => console.log(msg)),
    mergeMap((socketMessage) => handleGameTransactions(socketMessage, state$.value))
  );
}

function PlayerTransactionsEpic(action$, state$) {
  return action$.pipe(
    ofType(socketMsg),
    pluck('payload'),
    filter(({ MessageType, }) => 
      (MessageType === PLAYER_CREATED) || 
      (MessageType === PLAYER_UPDATED)),
    tap((msg) => console.log(msg)),
    mergeMap((socketMessage) => handlePlayerTransactions(socketMessage, state$.value))
  );
}

function PlayerOperationsEpic(action$, state$) {
  return action$.pipe(
    ofType(socketMsg),
    pluck('payload'),
    filter(({ MessageType, }) => 
      (MessageType === PLAYER_OFFLINE) || 
      (MessageType === PLAYER_ONLINE) || 
      (MessageType === PLAYER_LOCK) || 
      (MessageType === PLAYER_UNLOCK)),
    tap((msg) => console.log(msg)),
    mergeMap((socketMessage) => handlePlayerOperations(socketMessage, state$.value))
  );
}

function ConfigOperationsEpic(action$, state$) {
  return action$.pipe(
    ofType(socketMsg),
    pluck('payload'),
    filter(({ MessageType, }) => 
      (MessageType === TABLE_UPDATED)),
    tap((msg) => console.log(msg)),
    mergeMap((socketMessage) => handleConfigOperations(socketMessage, state$.value))
  );
}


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
}) => handleErrors(socketMessage, state) || EMPTY;


const socketEpic = (action$, state$) =>
  action$.pipe(
    ofType(socketRequest),
    switchMap(() => {
      const loc = window.location;

      const {
          REACT_APP_WS_HOST = `${window.location.host}`,
          REACT_APP_WS_PATH = `/lobby/wsclient/cage`,
        } = window
      const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
      const url = `${protocol}//${REACT_APP_WS_HOST}${REACT_APP_WS_PATH}?${qs.stringify(qs.parse(location.search, {ignoreQueryPrefix: true}))}`

      const initMessage = { MessageType: 'INITIALIZE'}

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

  initialDataEpic,

  MoneyTransactionsHistoryEpic,
  GameTransactionsEpic,
  RoundTransactionsEpic,
  PlayerTransactionsEpic,
  PlayerOperationsEpic,
  ConfigOperationsEpic,

);