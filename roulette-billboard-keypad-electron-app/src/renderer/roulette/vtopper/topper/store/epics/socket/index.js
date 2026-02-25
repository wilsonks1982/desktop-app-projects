import { flatMap, pluck, filter, mergeMap } from "rxjs/operators";
import { ofType, combineEpics } from "redux-observable";

import {
  INITIAL_DATA,
  GAME_RESULT,
  PLACE_YOUR_BETS,
  NO_MORE_BETS,
  CURRENT_BALANCE,
  TABLE_UPDATE,
} from "../../../../tykhe/constants/es";
import { actions } from "../../../../tykhe/bootstrap";

import handleInitialData from "./handleInitialData";
import handleGameResult from "./handleGameResult";
import handleRoundStatus from "./handleRoundStatus";
import handleTableUpdate from "./handleTableUpdate";

const {
  socketActions: { socket },
} = actions;

function initialDataEpic(action$, state$) {
  return action$.pipe(
    ofType(socket.message),
    pluck("payload"),
    filter(({ MessageType }) => MessageType === INITIAL_DATA),
    mergeMap((socketMessage) => handleInitialData(socketMessage, state$.value))
  );
}

function gameResultEpic(action$, state$) {
  return action$.pipe(
    ofType(socket.message),
    pluck("payload"),
    filter(({ MessageType }) => MessageType === GAME_RESULT),
    mergeMap((socketMessage) => handleGameResult(socketMessage, state$.value))
  );
}

function roundStatusEpic(action$, state$) {
  return action$.pipe(
    ofType(socket.message),
    pluck("payload"),
    filter(({ MessageType }) =>
      [PLACE_YOUR_BETS, NO_MORE_BETS, CURRENT_BALANCE].includes(MessageType)
    ),
    mergeMap((socketMessage) => handleRoundStatus(socketMessage, state$.value))
  );
}

function tableUpdateEpic(action$, state$) {
  return action$.pipe(
    ofType(socket.message),
    pluck("payload"),
    filter(({ MessageType }) => MessageType === TABLE_UPDATE),
    mergeMap((socketMessage) => handleTableUpdate(socketMessage, state$.value))
  );
}

export default combineEpics(
  initialDataEpic,
  gameResultEpic,
  roundStatusEpic,
  tableUpdateEpic
);
