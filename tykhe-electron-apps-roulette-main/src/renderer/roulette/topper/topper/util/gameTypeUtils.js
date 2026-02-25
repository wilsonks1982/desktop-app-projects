import qs from 'qs';

export const RNG_ROULETTE_GAME_ID = 48;

export const gameIdFromURL = Number(qs.parse(location.search, { ignoreQueryPrefix: true, }).game_id);
