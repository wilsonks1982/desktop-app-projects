import { pathOr, compose, map } from 'ramda';
import { formatAmount } from '../../../../../../tykhe/utils';
import { ROULETTE_BET_TYPES, JACKPOT, AMOUNT_TYPES } from '../../../../../../tykhe/constants/es';
import { parseDateTime } from './utils';

const isJackpotBet = ({index}) => index === JACKPOT;

const {
  BET_MATCHES
} = ROULETTE_BET_TYPES;

const BET_TYPE_LABELS_MAP = {
  1: {
    label: 'round_details.details_single_bet'
  },
  2: {
    label: 'round_details.details_split_bet'
  },
  3: {
    label: 'round_details.details_street_bet'
  },
  4: {
    label: 'round_details.details_corner_bet'
  },
  5: {
    label: 'round_details.details_street_bet'
  },
  6: {
    label: 'round_details.details_six_line_bet'
  },
  7: {
    label: 'round_details.details_column_bet'
  },
  8: {
    label: 'round_details.details_dozen_bet'
  },
  900: {
    label: 'round_details.details_low_bet'
  },
  901: {
    label: 'round_details.details_even_bet'
  },
  902: {
    label: 'round_details.details_black_bet'
  },
  903: {
    label: 'round_details.details_red_bet'
  },
  904: {
    label: 'round_details.details_odd_bet'
  },
  905: {
    label: 'round_details.details_high_bet'
  },
  [JACKPOT]: {
    label: 'round_details.details_jackpot'
  }
};

const computeBetLabel = ({index}) => {
  if (isJackpotBet({index})) {return BET_TYPE_LABELS_MAP[JACKPOT];}

  const indexStr = `${index}`;
  const indexNo = +index;
  const key = indexNo >= 900 ? indexNo : indexStr.charAt(0);
  return BET_TYPE_LABELS_MAP[key];
};

const computeBetMatches = ({index}) => {
  if (isJackpotBet({index})) {return {matches: []};}

  const matches = BET_MATCHES[`index-${index}`].map(i => {
    const number = i - 100;
    return number === 37 ? '00' : number;
  });

  const sanitized = +index < 700 ? matches : matches.slice(1);
  
  return {
    matches: sanitized
  };

};

export default function parseRouletteDetails({
  result,
  dateFormat,
  amountFormat,
  locale
}) {
  const {
    RoundID,
    RoundDateTime,
    SessionCurrency,
    GameString
  } = result.find(({GameString: gs}) => gs) || {};

  const {
    WinningIndexes: wi = [],
    WinningNumber,
    BetsList,
    BetAmount = 0,
    TotalWin = 0
  } = JSON.parse(GameString);
  
  const winningIndexes = wi.reduce((acc, {WinAmount,WinningIndex}) => ({ ...acc,
    [WinningIndex]: {
      win: WinAmount,
      index: WinningIndex
    }
  }), {});

  const bets = compose(map(b => ({
    index: isJackpotBet(b) ? 'jackpot' : +b.index,
    label: `${pathOr(b.label, b.label.split('.'))(locale)}${b.matches.length ? ':' : ''} ${b.matches.join(', ')}`,
    bet: formatAmount(b.betValue, AMOUNT_TYPES.BET, amountFormat, SessionCurrency),
    win: formatAmount((winningIndexes[b.index] || {}).win || 0, AMOUNT_TYPES.BET, amountFormat, SessionCurrency)
  })), map(b => ({ ...b,
    ...computeBetLabel(b),
    ...computeBetMatches(b)
  })))(BetsList);
  
  return {
    roundId: RoundID,
    ...parseDateTime(RoundDateTime, dateFormat),
    bets,
    winningNumber: WinningNumber,
    totalBet: formatAmount(BetAmount, AMOUNT_TYPES.BET, amountFormat, SessionCurrency),
    totalWin: formatAmount(TotalWin, AMOUNT_TYPES.BET, amountFormat, SessionCurrency)
  };
}