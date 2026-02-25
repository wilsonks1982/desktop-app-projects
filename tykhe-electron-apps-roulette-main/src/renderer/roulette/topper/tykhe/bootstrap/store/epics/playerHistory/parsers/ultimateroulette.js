import { formatAmount } from '@ezugi/utils';
import { ROULETTE_BET_TYPES, AMOUNT_TYPES } from '@ezugi/constants';
import { parseDateTime } from './utils';
const {
  BET_MATCHES
} = ROULETTE_BET_TYPES;

const getNumberFromIndex = index => index - 100;

const highestStraightUpNumberIndex = 136;
export default function parseRouletteDetails({
  result,
  dateFormat,
  amountFormat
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
    WinningBets,
    TotalWin = 0,
    BetAmount,
    WinningNumber,
    Multipliers,
    BetsList
  } = JSON.parse(GameString);
  const multipliersValuesObj = Multipliers.reduce((acc, curr) => {
    acc[curr.number] = curr.value;
    return acc;
  }, {});
  const sanitizedBetList = Object.keys(BetsList).filter(element => BET_MATCHES[`index-${element}`] !== undefined);
  const betsInfo = sanitizedBetList.reduce((acc, curr) => {
    const numbersIndexes = BET_MATCHES[`index-${curr}`];
    const numbersString = numbersIndexes.reduce((accumulator, currentValue, index) => {
      const punctuation = index === numbersIndexes.length - 1 ? '' : ', ';
      if (currentValue <= 136) accumulator += `${getNumberFromIndex(currentValue)}${punctuation}`;
      return accumulator;
    }, '');
    acc.push({
      index: curr,
      numbers: numbersString,
      betValue: formatAmount(BetsList[curr], AMOUNT_TYPES.BET, amountFormat, SessionCurrency),
      isWinner: Object.keys(WinningBets).includes(curr),
      winAmount: WinningBets[curr] || 0,
      ...(curr <= highestStraightUpNumberIndex && {
        hasMultiplier: Object.keys(multipliersValuesObj).includes(getNumberFromIndex(curr).toString()),
        multiplierValue: multipliersValuesObj[getNumberFromIndex(curr)]
      })
    });
    return acc;
  }, []);
  const formattedMultiplierRows = Multipliers.reduce((acc, curr) => {
    const isNewType = !acc[0].previousTypes.includes(curr.type);
    const currentType = !isNewType ? ' ' : curr.type;

    if (isNewType) {
      acc[0].previousTypes.push(curr.type);
    }

    acc.push({
      type: curr.type,
      typeLabel: currentType,
      number: curr.number,
      value: curr.value,
      isActive: curr.active,
      initialValue: curr.initialValue,
      hasBonus: curr.hasBonus
    });
    return acc;
  }, [{
    previousTypes: []
  }]);
  return {
    WinningBets,
    BetAmount: formatAmount(BetAmount, AMOUNT_TYPES.BET, amountFormat, SessionCurrency),
    TotalWin: formatAmount(TotalWin, AMOUNT_TYPES.BET, amountFormat, SessionCurrency),
    WinningNumber,
    multipliersRows: formattedMultiplierRows.slice(1),
    betsInfo,
    roundId: RoundID,
    ...parseDateTime(DateInserted, dateFormat)
  };
}