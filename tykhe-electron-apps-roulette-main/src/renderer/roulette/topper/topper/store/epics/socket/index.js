import { flatMap, pluck, filter, mergeMap } from 'rxjs/operators';
import { ofType, combineEpics, } from 'redux-observable';

import { INITIAL_DATA, GAME_RESULT, PLACE_YOUR_BETS, NO_MORE_BETS, CURRENT_BALANCE } from '../../../../tykhe/constants/es';
import { actions, } from '../../../../tykhe/bootstrap';

import handleInitialData from './handleInitialData';
import handleGameResult from './handleGameResult';
import handleRoundStatus from './handleRoundStatus';


const {
  socketActions: { socketMessage, },
} = actions;

function initialDataEpic(action$, state$) {
  return action$.pipe(
    ofType(socketMessage),
    pluck('payload'),
    filter(({ MessageType, }) => MessageType === INITIAL_DATA),
    mergeMap((socketMessage) => handleInitialData(socketMessage, state$.value))
  );
}

function gameResultEpic(action$, state$) {
  return action$.pipe(
    ofType(socketMessage),
    pluck('payload'),
    filter(({ MessageType, }) => MessageType === GAME_RESULT),
    mergeMap((socketMessage) => handleGameResult(socketMessage, state$.value))
  );
}

function roundStatusEpic(action$ , state$) {
  return action$.pipe(
    ofType(socketMessage),
    pluck('payload'),
    filter(({ MessageType, }) => [ PLACE_YOUR_BETS, NO_MORE_BETS, CURRENT_BALANCE ].includes(MessageType)),
    mergeMap((socketMessage) => handleRoundStatus(socketMessage, state$.value)),
  );
}

export default combineEpics(initialDataEpic, gameResultEpic, roundStatusEpic);
