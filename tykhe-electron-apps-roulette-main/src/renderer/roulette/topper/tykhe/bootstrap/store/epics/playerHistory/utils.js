/* eslint-disable eqeqeq */
import qs from 'qs';
import { formatSelector } from '../../selectors';
import { localeSelector } from '../../selectors/locale';
import { GAME_ID_TO_SLUGS_MAP, GAME_SLUGS } from '../../../constants/game';


const {
  REACT_APP_API_ORIGIN = `http://${window.location.host}`,
  DAY_HISTORY_API,
  RECORDS_HISTORY_API,
  REACT_APP_API_FETCH_DETAILED_HISTORY,
} = window;

const FETCH_PLAYER_HISTORY_URL = `${REACT_APP_API_ORIGIN}${DAY_HISTORY_API}`;
const FETCH_DAY_RECORDS_HISTORY_URL = `${REACT_APP_API_ORIGIN}${RECORDS_HISTORY_API}`;
const FETCH_DETAILED_HISTORY_URL = `${REACT_APP_API_ORIGIN}${REACT_APP_API_FETCH_DETAILED_HISTORY}`;

const parsersMap = {
  [GAME_SLUGS.BAC]: () => import('./parsers/baccarat'),
  [GAME_SLUGS.ROU]: () => import('./parsers/roulette'),
  [GAME_SLUGS.ANDAR]: () => import('./parsers/andarbahar'),
  [GAME_SLUGS.UAB]: () => import('./parsers/andarbahar'),
};

export const JACKPOT = 'Jackpot';
export const isJackpotBet = ({ index }) => index === JACKPOT;


export const getPlayerHistory = params =>
  fetch(`${FETCH_PLAYER_HISTORY_URL}?${qs.stringify(params)}`, { credentials: 'include' })
    .then(res => res.json())
    .catch(err => Promise.reject(err));

export const getDayRoundsHistory = params =>
  fetch(`${FETCH_DAY_RECORDS_HISTORY_URL}?${qs.stringify(params)}`, { credentials: 'include' })
    .then(res => res.json())
    .catch(err => Promise.reject(err));

export const getRoundDetails = (params, state) =>
  fetch(`${FETCH_DETAILED_HISTORY_URL}?${qs.stringify(params)}`, { credentials: 'include' })
    .then(res => res.json())
    .then(async res => {
      if (res.error_code || res.error_message) return Promise.reject(res);

      try {
        const { result } = res || {};
        if (!result || result.length === 0) throw new Error('No result');

        const lastTransaction = result[0].ActionID != 2 ? result[0] :
          result.filter(({ ActionID }) => ActionID == 2).sort((a, b) => +a.Bankroll > +b.Bankroll ? -1 : 1)[0];

        const { GameTypeID: gameId, Bankroll: endBalance, RoundDateTime: endDateTime, SessionCurrency: currency } = lastTransaction || result[0];
        const { Bankroll: startBalance, Bet: startBet, RoundDateTime: startDateTime } = result[result.length - 1];

        const gameSlug = GAME_ID_TO_SLUGS_MAP[gameId];
        const { default: parserFn = x => x } = await parsersMap[gameSlug]();

        const locale = localeSelector(state);
        const { dateFormat, ...amountFormat } = formatSelector(state);

        const parsedData = parserFn({ result, dateFormat, amountFormat, locale });

        return Promise.resolve({
          currency,
          startBalance: +startBalance + +startBet,
          endBalance: +endBalance,
          startDateTime,
          endDateTime,
          ...parsedData
        });
      } catch (e) {
        return Promise.reject(e);
      }
    }).catch(err => Promise.reject(err));