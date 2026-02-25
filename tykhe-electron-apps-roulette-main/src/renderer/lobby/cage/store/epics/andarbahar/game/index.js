import { combineEpics, ofType, } from 'redux-observable';
import { EMPTY, of, } from 'rxjs';
import { filter, map, pluck, flatMap, } from 'rxjs/operators';
import { PLACE_YOUR_BETS, SHUFFLE, } from '../../../../constants/socketMessages';
import { ls, } from '../../../../utils';

import { getStats, JOKER_STATS_INITIAL_DATA, } from './utils';
import { WELCOME_DIALOG, NO_WELCOME_DIALOG_UAB } from '../../../constants';
import { isUABonURL, } from '../../../../util/utils';

import { socketMessage } from '../../../slices/common/socketSlice';
import { gameSet, gameStart } from '../../../slices/common/gameSlice';
import { dialogAdd } from '../../../slices/common/dialogSlice';

import { abStatsSelector, } from '../../../selectors/game';

const [ err, noWelcomeDialogUab, ] = ls.get(NO_WELCOME_DIALOG_UAB);

const jokerStatisticsEpic = (action$, state$) => action$.pipe(
  ofType(socketMessage),
  pluck('payload'),
  filter(({ MessageType, }) => [ SHUFFLE, PLACE_YOUR_BETS, ].includes(MessageType)),
  map(({ MessageType, JokerStatistics, }) => gameSet({
    stats: {
      joker: MessageType === SHUFFLE ? JOKER_STATS_INITIAL_DATA : getStats(JokerStatistics, true),
      ab: { ...abStatsSelector(state$.value), },
    },
  })),
);

const welcomeDialogEpic = (action$) => action$.pipe(
  ofType(gameStart),
  flatMap(() => (((err || !noWelcomeDialogUab) && isUABonURL)
    ? of(dialogAdd({ name: WELCOME_DIALOG, })) : EMPTY))
);

export default combineEpics(jokerStatisticsEpic, welcomeDialogEpic);
