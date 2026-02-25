import bowser from 'bowser';
import { mergeDeepRight, } from 'ramda';
import {
  socketEpic, 
  betsEpic, 
  soundEpic, 
  betsReducer, 
  statisticsReducer, 
} from './store';
import {
  gameResultsClassName, gameVideoClassName, gameHeaderClassName, gameFooterClassName,
} from './styles';
import { gameIdFromURL, RNG_ROULETTE_GAME_ID, } from './util';
import { PlayGreetingsVideo, } from './components/GreetingsVideo';

const isHandheld = bowser.mobile || bowser.tablet;
const noComponent = () => Promise.resolve({ default: () => null, });

const defaultConfig = {
  components: {
    GameHeader: () => import('./views/GameHeader'),
    GameBoard: () => import('./views/GameBoard/GameBoard'),
    // VideoOverlay: noComponent,
    // ProgressBar: noComponent,
    // Payouts: () => import('./views/GameDrawer/widgets/Payouts/Payouts'),
    // Statistics: () => import('./views/GameDrawer/widgets/Statistics/Statistics'),
    // StatsWheel: () => import('./components/StatsWheel/StatsWheel'),
    // Racetrack: () => import('./views/GameBoard/components/Racetrack/Racetrack'),
    // PreviousSpinsStack: () => import('./components/PreviousSpinsStack/PreviousSpinsStack'),
    // StatsTable: () => import('./components/StatsTable/StatsTable'),
    ResultMessage: () => import('./components/ResultMessage/ResultMessage'),
    GameNotifications: () => import('./views/GameNotifications'),
    GameFooter: () => import('./views/GameFooter')

  },
  store: {
    epics: [socketEpic, betsEpic, soundEpic ],
    reducers: {
      bets: betsReducer,
      statistics: statisticsReducer,
    },
  },
  props: {

  },

};
export default () => {
    return defaultConfig;
  
};
