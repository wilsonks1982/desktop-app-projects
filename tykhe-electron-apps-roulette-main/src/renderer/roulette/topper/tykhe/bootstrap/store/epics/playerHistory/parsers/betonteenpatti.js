import { pathOr, propOr } from 'ramda';
import { BET_ON_TEEN_PATTI_BET_TYPES, AMOUNT_TYPES } from '@ezugi/constants';
import { formatAmount } from '@ezugi/utils';
import { parseDateTime } from './utils';
const BET_TYPE_LABELS_MAP = {
  [BET_ON_TEEN_PATTI_BET_TYPES.PLAYER_A]: 'bets.player_a',
  [BET_ON_TEEN_PATTI_BET_TYPES.PLAYER_B]: 'bets.player_b',
  [BET_ON_TEEN_PATTI_BET_TYPES.PAIR_PLUS_A]: 'bets.pair_plus_a',
  [BET_ON_TEEN_PATTI_BET_TYPES.PAIR_PLUS_B]: 'bets.pair_plus_b',
  [BET_ON_TEEN_PATTI_BET_TYPES.SIX_CARD]: 'bets.six_card'
};
export default function parseThreeCardPokerDetails({
  result,
  dateFormat,
  amountFormat,
  locale
}) {
  const {
    RoundID,
    DateInserted,
    SessionCurrency,
    GameString
  } = result.find(({
    GameString: gs
  }) => gs) || {};
  const {
    WinningHand: {
      playerACards,
      playerBCards,
      playerAHand,
      playerBHand,
      WinningHand
    },
    BetsList,
    TotalWin,
    WinningBets
  } = JSON.parse(GameString);
  const bets = Object.entries(BetsList).reduce((acc, [key, value]) => {
    const winAmount = propOr(0, key)(WinningBets);
    if (!winAmount && !value) return acc;
    acc[key] = {
      index: key,
      label: `${pathOr(BET_TYPE_LABELS_MAP[key], (BET_TYPE_LABELS_MAP[key] || '').split('.'))(locale)}`,
      bet: formatAmount(value, AMOUNT_TYPES.BET, amountFormat, SessionCurrency),
      win: formatAmount(winAmount, AMOUNT_TYPES.BET, amountFormat, SessionCurrency)
    };
    return acc;
  }, {});
  const totalBet = Object.entries(BetsList).reduce((acc, [, value]) => acc + (+value || 0), 0);
  return {
    roundId: RoundID,
    ...parseDateTime(DateInserted, dateFormat),
    bets,
    playerACards,
    playerAHand,
    playerBCards,
    playerBHand,
    winner: WinningHand,
    totalBet: formatAmount(totalBet, AMOUNT_TYPES.BET, amountFormat, SessionCurrency),
    totalWin: formatAmount(TotalWin, AMOUNT_TYPES.BET, amountFormat, SessionCurrency)
  };
}