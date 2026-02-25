import { compose, last, mapObjIndexed, pathOr, propOr, values, sum, length } from 'ramda';
import { formatAmount } from '../../../../../../tykhe/utils';
import { ANDAR_BAHAR_BET_TYPES, AMOUNT_TYPES } from '../../../../../../tykhe/constants/es';
import { parseDateTime } from './utils';

const BET_TYPE_LABELS_MAP = {
  [ANDAR_BAHAR_BET_TYPES.ANDAR]: 'bets.andar',
  [ANDAR_BAHAR_BET_TYPES.BAHAR]: 'bets.bahar',
  [ANDAR_BAHAR_BET_TYPES.ONE_TO_FIVE]: 'andarbahar_ui.Joker_1_5',
  [ANDAR_BAHAR_BET_TYPES.SIX_TO_TEN]: 'andarbahar_ui.Joker_6_10',
  [ANDAR_BAHAR_BET_TYPES.ELEVEN_TO_FIFTEEN]: 'andarbahar_ui.Joker_11_15',
  [ANDAR_BAHAR_BET_TYPES.SIXTEEN_TO_TWENTYFIVE]: 'andarbahar_ui.Joker_16_25',
  [ANDAR_BAHAR_BET_TYPES.TWENTYSIX_TO_THIRTY]: 'andarbahar_ui.Joker_26_30',
  [ANDAR_BAHAR_BET_TYPES.THIRTYONE_TO_THIRTYFIVE]: 'andarbahar_ui.Joker_31_35',
  [ANDAR_BAHAR_BET_TYPES.THIRTYSIX_TO_FOURTY]: 'andarbahar_ui.Joker_36_40',
  [ANDAR_BAHAR_BET_TYPES.FOURTYONE_OR_MORE]: 'andarbahar_ui.Joker_41'
};
const BET_NAME_TO_CARDS = {
  [ANDAR_BAHAR_BET_TYPES.ANDAR]: 'AndarCards',
  [ANDAR_BAHAR_BET_TYPES.BAHAR]: 'BaharCards'
};
const WINNIG_HAND_TO_BET_NAME = {
  Andar: [ANDAR_BAHAR_BET_TYPES.ANDAR],
  Bahar: [ANDAR_BAHAR_BET_TYPES.BAHAR]
};
export default function parseAndarBaharDetails({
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
  const parsedGameString = JSON.parse(GameString);
  const {
    WinningBets,
    BetsList,
    BetAmount = 0,
    TotalWin = 0,
    AndarCards = [],
    BaharCards = [],
    JokerCards = [],
    WinningHand = '',
    commission: commissionRate = 0,
    sideBetMultiplier = {},
    multiplierCards: rawMultiplierCards = {}
  } = parsedGameString;
  const bets = compose(values, mapObjIndexed((value, index) => {
    let mainBetMultiplier;

    if (BET_NAME_TO_CARDS[index]) {
      const playerCards = parsedGameString[BET_NAME_TO_CARDS[index]].map(({
        CardName
      }) => CardName);
      mainBetMultiplier = Object.entries(rawMultiplierCards).reduce((acc, [card, multiplier]) => playerCards.includes(card) ? acc * multiplier : acc, 1);

      if (mainBetMultiplier === 1) {
        mainBetMultiplier = undefined;
      }
    }

    const multiplier = sideBetMultiplier[index] || WinningBets[index] && mainBetMultiplier;
    return {
      index,
      label: `${pathOr(BET_TYPE_LABELS_MAP[index], (BET_TYPE_LABELS_MAP[index] || '').split('.'))(locale)}`,
      bet: formatAmount(value, AMOUNT_TYPES.BET, amountFormat, SessionCurrency),
      win: formatAmount(propOr(0, index)(WinningBets), AMOUNT_TYPES.BET, amountFormat, SessionCurrency),
      isMainBet: !!BET_NAME_TO_CARDS[index],
      winnerWithMultiplier: multiplier && !!WinningBets[index],
      multiplier
    };
  }))(BetsList);
  const multiplierCards = Object.entries(rawMultiplierCards).map(([cardName, value]) => ({
    cardName,
    value,
    winner: WinningBets[WINNIG_HAND_TO_BET_NAME[WinningHand]] && parsedGameString[BET_NAME_TO_CARDS[WINNIG_HAND_TO_BET_NAME[WinningHand]]].some(({
      CardName
    }) => CardName === cardName)
  }));
  const commission = BetAmount * commissionRate / 100;
  return {
    roundId: RoundID,
    ...parseDateTime(DateInserted, dateFormat),
    bets,
    lastAndarCard: last(AndarCards),
    lastBaharCard: last(BaharCards),
    jokerCard: last(JokerCards),
    cardsDealt: sum([length(AndarCards), length(BaharCards)]),
    winner: WinningHand,
    totalBet: formatAmount(BetAmount + commission, AMOUNT_TYPES.BET, amountFormat, SessionCurrency),
    totalWin: formatAmount(TotalWin, AMOUNT_TYPES.BET, amountFormat, SessionCurrency),
    ...(commission && {
      commission: formatAmount(commission, AMOUNT_TYPES.BET, amountFormat, SessionCurrency)
    }),
    multiplierCards,
    hasMainBets: !!(BetsList[ANDAR_BAHAR_BET_TYPES.ANDAR] || BetsList[ANDAR_BAHAR_BET_TYPES.BAHAR])
  };
}