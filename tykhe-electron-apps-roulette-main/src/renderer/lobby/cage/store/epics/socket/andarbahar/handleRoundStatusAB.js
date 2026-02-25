import { of, } from 'rxjs';
import { PLACE_YOUR_BETS, SHUFFLE, } from '../../../../constants/socketMessages';

import { commissionValueSelector, } from '../../../selectors/bets';

import { roundSet } from '../../../slices/common/roundSlice';
import { gameSet } from '../../../slices/common/gameSlice';

export default function handleRoundStatusAB(socketMessage, state) {
  const { MessageType, gameStep = null, commission, } = socketMessage;
  const prevBetCommission = commissionValueSelector(state);
  const canPlaceBets = [ SHUFFLE, PLACE_YOUR_BETS, ].includes(MessageType);
  const resetMultipliers = MessageType === SHUFFLE;

  return of(
    roundSet({
      roundStatus: MessageType,
      canPlaceBets,
      gameStep,
      ...(canPlaceBets ? { winnerList: [], } : {}),
      ...(canPlaceBets ? { gameResults: {} } : {}),
    }),
    gameSet({
      commission: commission ?? prevBetCommission,
      ...(resetMultipliers ? { multipliers: {}, } : {}),
    }),
  );
}
