import { createSelector, } from 'reselect';
import { takeLast, map, pipe, reverse, } from 'ramda';
import { getCardUIName, } from '../../util/cards';
import { LAST_CARDS_COUNT, } from '../../constants/ui';
import { gameIdSelector } from './pfm';


const selectGame = (state) => state.game;

export const lastGameResultSelector = createSelector(
  selectGame,
  (game) => game.gameResults,
);

const selectStats = createSelector(
  selectGame,
  ({ stats, }) => stats || {}
);

export const abStatsSelector = createSelector(
  selectStats,
  ({ ab, }) => ab
);

export const jokerStatsSelector = createSelector(
  selectStats,
  ({ joker, }) => joker
);

export const jokerCardsHistSelector = createSelector(
  selectGame,
  ({ history = [], }) => pipe(
    map(({ JokerCard, WinningHand, }) => ({
      card: getCardUIName(JokerCard),
      winner: WinningHand,
    })),
    takeLast(LAST_CARDS_COUNT),
    reverse(),
  )(history)
);

export const historySelector = createSelector(
  selectGame,
  ({ history, }) => history || [],
);

export const gameTypeSelector = createSelector(
  gameIdSelector,
  (gameId) => Number(gameId)
);

export const isABSelector = createSelector(
  gameTypeSelector,
  (gameId) => gameId === 38
);

export const isOTTABSelector = createSelector(
  gameTypeSelector,
  (gameId) => gameId === 39
);

export const isUABSelector = createSelector(
  gameTypeSelector,
  (gameId) => gameId === 55
);

export const isABorUABSelector = createSelector(
  isABSelector,
  isUABSelector,
  (isAB, isUAB) => isAB || isUAB
);

export const isABorOTTSelector = createSelector(
  isABSelector,
  isOTTABSelector,
  (isAB, isOTT) => isAB || isOTT
);

export const gameMultipliersSelector = createSelector(
  selectGame,
  ({ multipliers, }) => multipliers || {},
);

export const multiplierCardsSelector = createSelector(
  gameMultipliersSelector,
  ({ multiplierCards, }) => multiplierCards || {},
);

export const sideBetsMultiplierSelector = createSelector(
  gameMultipliersSelector,
  ({ sideBetMultiplier, }) => sideBetMultiplier || {},
);
