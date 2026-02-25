import { of, concat } from 'rxjs';
import { 
    CURRENT_BALANCE, 
    PLACE_YOUR_BETS, 
    NO_MORE_BETS 
  } from '../../../../constants/socketMessages';

import roundActions from '../../../actions/pfm/round';
import gameActions from '../../../actions/pfm/game';
import userActions from '../../../actions/pfm/user';
import tipsActions from '../../../actions/pfm/tips';


const {
  round
} = roundActions;
const {
  game
} = gameActions;
const {
  tips
} = tipsActions;

import { chipsSelector, selectedChipSelector, videoDelaySelector } from '../../../selectors';
import { roundSet } from '../../../slices/common/roundSlice';


export const TIP_PLACED = 'TipPlaced';
export const TIP_OUT_OF_LIMITS = 'TipOutOfLimits';

const getTimerLeftWithDelay = (state, time) => {
  const t = Math.floor(time - videoDelaySelector(state));
  return t < 0 ? 0 : t;
};

export default ((socketMessage, state) => {
  const {
    MessageType,
    roundId,
    balance,
    TimerTimeLeft,
    TimerTime,
    timeStamp,
    RoundTripStartTime,
    roundStartTimestamp
  } = socketMessage;

  switch (MessageType) {
    case CURRENT_BALANCE:
      {
        const currentChip = selectedChipSelector(state);
        if (!currentChip) throw new Error('Chips not configured'); // Select a lower value chip if balance dropped below currently selected chip

        if (balance < currentChip.value) {
          const chips = chipsSelector(state);
          const selectedChip = chipsSelector(state).reduce((acc, curr) => curr.value > acc.value && balance >= curr.value ? curr : acc, chips[0]);
          return concat(of(userActions.user.set({
            startBalance: balance,
            ...state.user,
            balance
          })), of(game.set({
            selectedChip
          })));
        }

        return of(userActions.user.set({
          startBalance: balance,
          ...state.user,
          balance
        }));
      }

    case TIP_PLACED:
      {
        return of(tips.success());
      }

    case TIP_OUT_OF_LIMITS:
      {
        return of(tips.failure());
      }

    case PLACE_YOUR_BETS:
      {
        const _timeLeft = getTimerLeftWithDelay(state, TimerTimeLeft);

        const forceNMB = _timeLeft <= 0 && TimerTime > 0;
        return of(roundSet({
          roundStatus: forceNMB ? NO_MORE_BETS : PLACE_YOUR_BETS,
          roundId,
          timestamp: timeStamp,
          canPlaceBets: !forceNMB,
          ...(!forceNMB ? {
            roundTime: RoundTripStartTime,
            roundStartTimestamp,
            timeLeft: _timeLeft,
            totalTime: getTimerLeftWithDelay(state, TimerTime),
            winningNumber: null,
            winAmount: 0
          } : {})
        }));
      }

    case NO_MORE_BETS:
      {
        return of(roundSet({
          roundStatus: NO_MORE_BETS,
          roundId,
          timestamp: timeStamp,
          canPlaceBets: false
        }));
      }

    default:
      {
        return null;
      }
  }
});