//socketEpic, betsEpic, soundEpic, analyticsEpic, betsReducer, statisticsReducer,

import betsReducer from './reducers/bets'
import statisticsReducer from './reducers/statistics'

import socketEpic from './epics/socket/index'
import betsEpic from './epics/bets/index'
import soundEpic from './epics/sound/index'
// import analyticsEpic from './epics/analytics/index'
import demoEpic from './epics/demo/index'


export {
    betsReducer,
    statisticsReducer,
    
    betsEpic,
    socketEpic,
    soundEpic,
    // analyticsEpic
    demoEpic,
}