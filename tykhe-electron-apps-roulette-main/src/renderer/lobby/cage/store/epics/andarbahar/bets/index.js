import { distinctUntilChanged, filter, flatMap, map, pluck, skipUntil, take, } from 'rxjs/operators';
import { concat, of, } from 'rxjs';
import { combineEpics, ofType, } from 'redux-observable';
import { equals, includes, isEmpty, isNil, length, map as rMap, } from 'ramda';
import { 
    GAME_RESULT, 
    NO_MORE_BETS, 
    PLACE_YOUR_BETS, 
    SHUFFLE, 
} from '../../../../constants/socketMessages';

import { allCurrentBetsSelector, commissionValueSelector, } from '../../../selectors/bets';
import { getTotalBet, } from './utils';
import { createPlaceBetRequestPayload, } from './utils/request';
import { validateBet, validateBetUndo, validateDouble, validateRebet, } from './utils/validations';
import { isUABSelector, } from '../../../selectors/game';
import { roundSet } from '../../../slices/common/roundSlice';
import { 
    betDouble,
    betHistoryPop,
    betHistoryReset,
    betRebet,
    betRequest, 
    betReset, 
    betSet,
    betSuccess,
    betTotalBetSet,
} from '../../../slices/andarbahar/betsSlice';


const placeBetEpic = (action$, state$) => action$.pipe(
  ofType(betRequest),
  pluck('payload'),
  map((bets) => validateBet(bets, state$.value)),
  flatMap(({ valid, bet: _bet, ...result }) => {
    const commission = commissionValueSelector(state$.value);
    const actions = [ ...(valid && _bet && !isEmpty(_bet) ? [ of(betSet({ ..._bet, commission, })), ] : []), ];

    actions.push(...rMap(of, result.actions));

    return concat(...actions);
  })
);

const betResetEpic = (action$, state$) => action$.pipe(
  ofType(roundSet),
  pluck('payload'),
  filter(({ roundStatus, }) => (isUABSelector(state$.value)
    ? SHUFFLE === roundStatus // AB Ultimate does not reset bets on GameResults
    : [ SHUFFLE, GAME_RESULT, ].includes(roundStatus))), // AB, OTT AB
  flatMap(() => concat(of(betReset())), of(betHistoryReset()))
);

const totalBetEpic = (action$, state$) => action$.pipe(
  ofType(betSet),
  map(() => {
    const currentBets = allCurrentBetsSelector(state$.value);
    const commission = commissionValueSelector(state$.value);

    return betTotalBetSet({
      value: getTotalBet(currentBets, commission),
    });
  })
);

const isBetStates = (args) => includes(args, [ SHUFFLE, PLACE_YOUR_BETS, ]);

const betRequestEpic = (action$, state$) => action$.pipe(
  ofType(roundSet),
  pluck('payload', 'roundStatus'),
  filter((roundStatus) => !isNil(roundStatus)),
  distinctUntilChanged(),
  filter(equals(NO_MORE_BETS)),
  skipUntil(
    action$.pipe(
      ofType(roundSet),
      pluck('payload', 'roundStatus'),
      distinctUntilChanged(),
      filter(isBetStates),
      take(1)
    )
  ),
  map(() => createPlaceBetRequestPayload(state$.value)),
  filter(length),
  flatMap((_actions) => concat(...rMap(of, _actions), of(betSuccess())))
);

const betUndoEpic = (action$, state$) => action$.pipe(
  ofType(betHistoryPop),
  map(() => validateBetUndo(null, state$.value)),
  flatMap((result) => {
    const actions = rMap(of, result.actions);
    return concat(...actions);
  })
);

const rebetEpic = (action$, state$) => action$.pipe(
  ofType(betRebet),
  map(() => validateRebet(null, state$.value)),
  flatMap((result) => {
    const actions = rMap(of, result.actions);
    return concat(...actions);
  })
);

const doubleEpic = (action$, state$) => action$.pipe(
  ofType(betDouble),
  map(() => validateDouble(null, state$.value)),
  flatMap((result) => {
    const actions = rMap(of, result.actions);
    return concat(...actions);
  })
);

export default combineEpics(
  placeBetEpic,
  totalBetEpic,
  betResetEpic,
  betRequestEpic,
  betUndoEpic,
  doubleEpic,
  rebetEpic,
);
