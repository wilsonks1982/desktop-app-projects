import { pathOr, propOr, compose, values, mapObjIndexed } from 'ramda';
import { BACCARAT_BET_TYPES, AMOUNT_TYPES } from '../../../../../../tykhe/constants/es';
import { formatAmount } from '../../../../../../tykhe/utils';
import { parseDateTime, formatWinningTotals } from './utils';

const BET_TYPE_LABELS_MAP = {
  [BACCARAT_BET_TYPES.PLAYER]: 'bets.player',
  [BACCARAT_BET_TYPES.BANKER]: 'bets.banker',
  [BACCARAT_BET_TYPES.DRAGON]: 'bets.dragon',
  [BACCARAT_BET_TYPES.TIGER]: 'bets.tiger',
  [BACCARAT_BET_TYPES.BOWLER]: 'bets.bowler',
  [BACCARAT_BET_TYPES.BATSMAN]: 'bets.batsman',
  [BACCARAT_BET_TYPES.TIE]: 'bets.tie',
  [BACCARAT_BET_TYPES.SUITED_TIE]: 'bets.suited_tie',
  [BACCARAT_BET_TYPES.BIG]: 'bets.big',
  [BACCARAT_BET_TYPES.PERFECT_PAIR]: 'bets.perfect_pair_b',
  [BACCARAT_BET_TYPES.PLAYER_PAIR]: 'bets.player_pair',
  [BACCARAT_BET_TYPES.BANKER_PAIR]: 'bets.banker_pair',
  [BACCARAT_BET_TYPES.EITHER_PAIR]: 'bets.either_pair',
  [BACCARAT_BET_TYPES.SMALL]: 'bets.small',
  [BACCARAT_BET_TYPES.SUPER_SIX]: 'bets.super_six',
  [BACCARAT_BET_TYPES.DRAGON_BONUS_PLAYER]: 'bets.dragon_bonus',
  [BACCARAT_BET_TYPES.DRAGON_BONUS_BANKER]: 'bets.dragon_bonus',
  [BACCARAT_BET_TYPES.TOTALS_1_TO_4]: 'payouts.totals_1_to_4',
  [BACCARAT_BET_TYPES.TOTALS_5_TO_6]: 'payouts.totals_5_to_6',
  [BACCARAT_BET_TYPES.TOTALS_7]: 'payouts.totals_7',
  [BACCARAT_BET_TYPES.TOTALS_8]: 'payouts.totals_8',
  [BACCARAT_BET_TYPES.TOTALS_9]: 'payouts.totals_9',
  [BACCARAT_BET_TYPES.NATURAL_PLAYER]: 'bets.player_natural',
  [BACCARAT_BET_TYPES.NATURAL_BANKER]: 'bets.banker_natural'
};
export default function parseBaccaratDetails({
  result,
  dateFormat,
  amountFormat,
  locale
}) {
  const {
    GameTypeID,
    RoundID,
    DateInserted,
    SessionCurrency,
    GameString
  } = result.find(({GameString: gs}) => gs) || {};


  const {
    WinningBets,
    BetsList,
    BetAmount = 0,
    TotalWin = 0,
    BankerCards,
    PlayerCards,
    WinningHand
  } = JSON.parse(GameString);

  const betsList = formatWinningTotals(BetsList);
  const winningBets = formatWinningTotals(WinningBets);
  const bets = compose(values, mapObjIndexed((value, index) => ({
    index,
    label: `${pathOr(BET_TYPE_LABELS_MAP[index], (BET_TYPE_LABELS_MAP[index] || '').split('.'))(locale)}`,
    bet: formatAmount(value, AMOUNT_TYPES.BET, amountFormat, SessionCurrency),
    win: formatAmount(propOr(0, index)(winningBets), AMOUNT_TYPES.BET, amountFormat, SessionCurrency)
  })))(betsList);
  return {
    gameId: +GameTypeID,
    roundId: RoundID,
    ...parseDateTime(DateInserted, dateFormat),
    bets,
    playerCards: PlayerCards,
    bankerCards: BankerCards,
    winner: WinningHand.WinningHand,
    totalBet: formatAmount(BetAmount, AMOUNT_TYPES.BET, amountFormat, SessionCurrency),
    totalWin: formatAmount(TotalWin, AMOUNT_TYPES.BET, amountFormat, SessionCurrency)
  };
}