import { legacy_createStore as createStore } from 'redux'
import { compose, applyMiddleware, combineReducers } from 'redux';
import { combineEpics, createEpicMiddleware } from 'redux-observable';
import logger from 'redux-logger'

import * as actions from './slices';
import * as selectors from './selectors';
import * as constants from './constants';
export { actions, selectors, constants };


//PFM specific Reducers
import configReducer from './slices/configSlice';
import dialogReducer from './slices/dialogSlice';
import errorReducer from './slices/errorSlice';
import gameReducer from './slices/gameSlice';
import playerHistoryReducer from './slices/playerHistorySlice';
import jackpotReducer from './slices/jackpotSlice';
import lobbyReducer from './slices/lobbySlice';
import localeReducer from './slices/localeSlice';
import mediaReducer from './slices/mediaSlice';
import menuReducer from './slices/menuSlice';
import notificationReducer from './slices/notificationSlice';
import pingReducer from './slices/pingSlice'
import roundReducer from './slices/roundSlice';
import settingsReducer from './slices/settingsSlice'
import socketReducer from './slices/socketSlice'
import soundReducer from './slices/soundSlice'
import tableReducer from './slices/tableSlice'
import tipsReducer from './slices/tipsSlice';
import uiReducer from './slices/uiSlice';
import userReducer from './slices/userSlice'
import videoReducer from './slices/videoSlice';


//PFM specific epics
import socketEpic from './epics/socket'
import configEpic from './epics/config'
import authEpic from './epics/auth';
import videoEpic from './epics/video'
import chipsEpic from './epics/game'
import { payoutsEpic } from './epics/config';


const pfmEpics = [
    configEpic,
    authEpic,
    videoEpic,
    socketEpic,
    // payoutsEpic,
    chipsEpic,
]

const pfmReducers = {
    config: configReducer,
    dialog: dialogReducer,
    error: errorReducer,
    game: gameReducer,
    history: playerHistoryReducer,
    jackpot: jackpotReducer,
    lobby: lobbyReducer,
    locale: localeReducer,
    media: mediaReducer,
    menu: menuReducer,
    notifications: notificationReducer,
    ping: pingReducer,
    round: roundReducer,
    settings: settingsReducer,
    socket: socketReducer,
    sound: soundReducer,
    table: tableReducer,
    tips: tipsReducer,
    ui: uiReducer,
    user: userReducer,
    video: videoReducer,

}

export default ({ reducers: gameReducers, epics: gameEpics  }) => {

    const appReducers = combineReducers({...pfmReducers, ...gameReducers})
    const appEpics = combineEpics(...pfmEpics, ...gameEpics, )

    var composeEnhancers = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;
    var epicMiddleware = createEpicMiddleware();

    var store = createStore(
        appReducers,
        {},
        composeEnhancers(applyMiddleware(epicMiddleware, logger))
        // composeEnhancers(applyMiddleware(epicMiddleware))
    );
    epicMiddleware.run(appEpics);

    return {
        store,
        appReducers,
        appEpics
    }
}