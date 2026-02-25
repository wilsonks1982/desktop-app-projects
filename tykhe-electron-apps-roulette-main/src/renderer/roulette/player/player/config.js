import bowser from 'bowser';
import { mergeDeepRight, } from 'ramda';
import {
  socketEpic, betsEpic, soundEpic, betsReducer, statisticsReducer, demoEpic,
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
    GameBoard: () => import('./views/GameBoard/GameBoard'),
    VideoOverlay: noComponent,
    ProgressBar: noComponent,
    Payouts: () => import('./views/GameDrawer/widgets/Payouts/Payouts'),
    Statistics: () => import('./views/GameDrawer/widgets/Statistics/Statistics'),
    ResultMessage: () => import('./components/ResultMessage/ResultMessage'),
    StatsWheel: () => import('./components/StatsWheel/StatsWheel'),
    Racetrack: () => import('./views/GameBoard/components/Racetrack/Racetrack'),
    PreviousSpinsStack: () => import('./components/PreviousSpinsStack/PreviousSpinsStack'),
    StatsTable: () => import('./components/StatsTable/StatsTable'),
  },
  store: {
    epics: [socketEpic, betsEpic, soundEpic, demoEpic ],
    reducers: {
      bets: betsReducer,
      statistics: statisticsReducer,
    },
  },
  props: {
    BoardToggle: {
      style: {
        height: '100%',
      },
    },
    GameResults: {
      className: isHandheld && gameResultsClassName,
    },
    GameHeader: {
      className: gameHeaderClassName,
    },
    GameFooter: {
      className: gameFooterClassName,
    },
    GameVideo: {
      className: isHandheld && gameVideoClassName,
    },
  },
  gameBoardHeight: 30,
  desktopBoardToggle: true,
  hideLeftSideDrawer: true,
};

const RNGRouletteConfig = {
  components: {
    VideoOverlay: () => import('./components/GreetingsVideo'),
  },
  props: {
    GameVideo: {
      gameVideoConfig: {
        playback: {
          autoplay: false,
        },
      },
      playIntro: PlayGreetingsVideo,
    },
  },
};

export default () => {
  switch (gameIdFromURL) {
  case RNG_ROULETTE_GAME_ID:
    return mergeDeepRight(defaultConfig, RNGRouletteConfig);
  default:
    return defaultConfig;
  }
};
