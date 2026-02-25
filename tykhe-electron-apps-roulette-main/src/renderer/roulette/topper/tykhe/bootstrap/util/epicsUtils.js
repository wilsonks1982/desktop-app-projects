import qs from 'qs';
export const getGameParams = () => ({ 
  "game_id": "7",
  "table_id": 221002,
  "limit_id": "758359",
  ...qs.parse(location.search, {ignoreQueryPrefix: true})
});
