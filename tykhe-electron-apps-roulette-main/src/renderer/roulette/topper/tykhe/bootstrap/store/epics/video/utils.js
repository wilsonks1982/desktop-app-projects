import { mapPropNames } from '../../../../utils';
import { GAME_RESULT, NO_MORE_BETS } from '../../../../constants/es/gameSocketMessages';
import humps from 'humps';
import qs from 'qs';
import { videoConfigSelector, definitionsSelector } from '../../selectors';
export const fetchCDNList = state => {
  const {
    gameId,
    playerId,
    tableId,
    operatorId,
    identifier
  } = videoConfigSelector(state);
  
  const {
    VIDEO_CDN_SERVICE
  } = definitionsSelector(state) || {};


  const params = qs.stringify({
    gameID: gameId,
    playerID: playerId,
    TableID: tableId,
    operatorID: operatorId,

    /* eslint-disable-next-line camelcase */
    video_type: 'nano_v2',
    identifier
  });
  const {
    REACT_APP_API_ORIGIN = `http://${window.location.host}`,
    REACT_APP_API_PATH_VIDEO_STREAM
  } = window

  return fetch(`${REACT_APP_API_ORIGIN}${REACT_APP_API_PATH_VIDEO_STREAM}?${params}`, {mode: 'cors',}).then(res => res.json()).catch(err => Promise.reject(err));
};
export const camelize = mapPropNames(humps.camelize);
export const isNoMoreBets = roundStatus => [GAME_RESULT, NO_MORE_BETS].includes(roundStatus);