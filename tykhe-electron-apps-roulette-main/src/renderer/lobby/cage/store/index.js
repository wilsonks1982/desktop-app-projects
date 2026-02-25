import { legacy_createStore as createStore } from 'redux'
import { compose, applyMiddleware, combineReducers } from 'redux';
import { combineEpics, createEpicMiddleware } from 'redux-observable';
import logger from 'redux-logger'

import * as actions from './actions';
import * as selectors from './selectors';
export { actions, selectors };

//Admin Specific reducers
import adminReducer from './slices/admin/adminSlice'
import cageReducer from './slices/admin/cageSlice';

import logsReducer from './slices/admin/logsSlice'
import playersReducer from './slices/admin/playersSlice'
import moneyTransactionsReducer from './slices/admin/moneyTransactionsSlice'
import gameTransactionsReducer from './slices/admin/gameTransactionsSlice';
import operationsReducer from './slices/admin/operationsSlice';
import roundRecordsReducer from './slices/admin/roundTransactionsSlice'
import tablesReducer from './slices/admin/tablesSlice'
import socketReducer from './slices/common/socketSlice'

//PFM specific Reducers
import configReducer from './slices/common/configSlice';
import errorReducer from './slices/common/errorSlice';

//Admin Specific Epics
import playersEpic from './epics/admin/players'
import adminEpic from './epics/admin/admin'
import socketEpic from './epics/socket'

//PFM specific epics
import configEpic from './epics/common/config'
import authEpic from './epics/common/auth';

const adminEpics = [socketEpic, playersEpic, adminEpic]
const pfmEpics = [
    configEpic,
    authEpic,
]
export default () => {
    const appReducers = combineReducers({
        admin: adminReducer,
        cage: cageReducer,
        logs: logsReducer,
        players: playersReducer,
        moneyTransactions: moneyTransactionsReducer,
        gameTransactions: gameTransactionsReducer,
        roundRecords: roundRecordsReducer,
        operations: operationsReducer,

        config: configReducer,
        error: errorReducer,

        socket: socketReducer,
        tables: tablesReducer,
    })
    const appEpics = combineEpics(...adminEpics, ...pfmEpics)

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