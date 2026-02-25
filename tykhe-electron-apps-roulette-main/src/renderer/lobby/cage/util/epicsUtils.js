import qs from 'qs';
export const getGameParams = () => ({ 
  table_id: "221002", 
  ...qs.parse(location.search, {ignoreQueryPrefix: true})
});
