import betsReducer from './reducers/bets'
import statisticsReducer from './reducers/statistics'

import socketEpic from './epics/socket/index'
import betsEpic from './epics/bets/index'
import soundEpic from './epics/sound/index'


export {
    betsReducer,
    statisticsReducer,
    
    betsEpic,
    socketEpic,
    soundEpic,
}