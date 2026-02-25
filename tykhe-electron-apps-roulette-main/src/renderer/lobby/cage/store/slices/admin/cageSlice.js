import { createSlice } from "@reduxjs/toolkit";


const cageSlice = createSlice({
    name: 'cage',
    initialState: {
        alerts: {
            clearRecords: false,
        },
        modals: {
            superAdmin: false,

            cashier: false,
            configuration: false,
            betRecords: false,
            cashRecords: false,
            winRecords: false,
            roundRecords: false,
            clearRecords: false,
            changePassword: false,
            logRecords: false,
        },
    },
    reducers: {
        alertClearRecordsOff(state, {payload}){state.alerts.clearRecords = false},
        alertClearRecordsOn(state, {payload}){state.alerts.clearRecords = true},

        superAdminOff(state, {payload}){state.modals.superAdmin = false},
        superAdminOn(state, {payload}){state.modals.superAdmin = true},
        cashierOff(state, {payload}){state.modals.cashier = false},
        cashierOn(state, {payload}){state.modals.cashier = true},
        configurationOff(state, {payload}){state.modals.configuration = false},
        configurationOn(state, {payload}){state.modals.configuration = true},

        betRecordsOff(state, {payload}){state.modals.betRecords = false},
        betRecordsOn(state, {payload}){state.modals.betRecords = true},       
        cashRecordsOff(state, {payload}){state.modals.cashRecords = false},
        cashRecordsOn(state, {payload}){state.modals.cashRecords = true},
        winRecordsOff(state, {payload}){state.modals.winRecords = false},
        winRecordsOn(state, {payload}){state.modals.winRecords = true},
        roundRecordsOff(state, {payload}){state.modals.roundRecords = false},
        roundRecordsOn(state, {payload}){state.modals.roundRecords = true},
        clearRecordsOff(state, {payload}){state.modals.clearRecords = false},
        clearRecordsOn(state, {payload}){state.modals.clearRecords = true},
        changePasswordOff(state, {payload}){state.modals.changePassword = false},
        changePasswordOn(state, {payload}){state.modals.changePassword = true},
        logRecordsOff(state, {payload}){state.modals.logRecords = false},
        logRecordsOn(state, {payload}){state.modals.logRecords = true},
        
    }
})

export const { 
    alertClearRecordsOff,
    alertClearRecordsOn,
    
    superAdminOff,
    superAdminOn,
    configurationOff,
    configurationOn,
    cashierOff,
    cashierOn,

    betRecordsOff,
    betRecordsOn,
    cashRecordsOff,
    cashRecordsOn,
    winRecordsOff,
    winRecordsOn,
    roundRecordsOff,
    roundRecordsOn,
    clearRecordsOff,
    clearRecordsOn,
    changePasswordOff,
    changePasswordOn,
    logRecordsOff,
    logRecordsOn,



} = cageSlice.actions
export default cageSlice.reducer