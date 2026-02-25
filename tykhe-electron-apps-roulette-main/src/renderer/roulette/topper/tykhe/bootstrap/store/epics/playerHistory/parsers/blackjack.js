import humps from 'humps';
import { pathOr, equals } from 'ramda';
import { formatAmount, mapPropNames } from '@ezugi/utils';
import { AMOUNT_TYPES } from '@ezugi/constants';
import { parseDateTime, BET_TYPES } from './utils';
export default function parseBlackJackDetails({
  result,
  dateFormat,
  amountFormat
}) {
  const doubleBetActions = result.filter(({
    BetType
  }) => equals(BetType, BET_TYPES.DOUBLE));
  const mappedData = result.filter(({
    GameString
  }) => GameString);
  const gameData = mappedData.map(({
    GameString
  }) => JSON.parse(GameString));
  const seats = gameData.map(({
    SeatId
  }) => SeatId);
  const dealerCards = {
    cards: gameData[0].DealerCards.map(cards => ({ ...mapPropNames(humps.camelize)(cards),
      totalCardValues: gameData[0].DealerCardHandValue
    }))
  };
  const totalBet = gameData.reduce((curr, acc) => curr + pathOr(0, ['BetAmount'], acc), 0);
  const totalWin = gameData.reduce((curr, acc) => curr + pathOr(0, ['WinAmount'], acc), 0);
  const sessionCurrency = result[0].SessionCurrency;
  return {
    doubleBetActions,
    seats,
    dealerCards,
    roundId: mappedData[0].RoundID,
    ...parseDateTime(mappedData[0].DateInserted, dateFormat),
    bets: gameData.map(({
      SeatId,
      PlayerCardHandValue,
      BetAmount,
      WinAmount,
      PlayerCards,
      BetsList,
      WinningBets
    }) => {
      const formattedWinningSidebets = {};
      Object.keys(WinningBets).forEach(sb => {
        const {
          Multiplier,
          WinAmount: sidebetWinAmount
        } = WinningBets[sb];
        formattedWinningSidebets[sb] = {
          Multiplier,
          WinAmount: formatAmount(sidebetWinAmount, AMOUNT_TYPES.BET, amountFormat, sessionCurrency)
        };
      });
      return {
        seatId: SeatId,
        sidebets: BetsList.map(({
          BetAmount: SidebetAmount,
          BetName
        }) => ({
          BetAmount: formatAmount(SidebetAmount, AMOUNT_TYPES.BET, amountFormat, sessionCurrency),
          BetName
        })),
        winningSidebets: formattedWinningSidebets,
        playerCards: {
          cards: PlayerCards.map(cards => ({ ...mapPropNames(humps.camelize)(cards),
            totalCardValues: PlayerCardHandValue
          }))
        },
        bet: formatAmount(BetAmount, AMOUNT_TYPES.BET, amountFormat, sessionCurrency),
        win: formatAmount(WinAmount, AMOUNT_TYPES.BET, amountFormat, sessionCurrency)
      };
    }),
    totalBet: formatAmount(totalBet, AMOUNT_TYPES.BET, amountFormat, sessionCurrency),
    totalWin: formatAmount(totalWin, AMOUNT_TYPES.BET, amountFormat, sessionCurrency)
  };
}