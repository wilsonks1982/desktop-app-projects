import { createSlice } from "@reduxjs/toolkit";
import { mergeDeepRight } from "ramda";
import { configUpdate } from "../common/configSlice";

const INITIAL_STATE = {
    flags: {
        info: false
    },
    drawers: {
        betDetails: false,
        manualUpdate: false,
    },
    'showInfoPaper': false,
    'tableName': 'AB-000',
    'tableDifferential': 5000,
    'tableLimit': {
        Min_Bet: 100,
        Max_Bet: 5000,
        Min_SideBet:100,
        Max_SideBet:2000,
        Min_Tie: 100,
        Max_Tie:5000  
    }
}
const adminSlice = createSlice({
    name: 'admin',
    initialState: INITIAL_STATE,
    reducers: {
        adminGameNew(state, {payload}){},
        adminGameCancel(state, {payload}){},
        adminGameElect(state, {payload}){},
        adminGameStart(state, {payload}){},
        adminGameSettle(state, {payload}){},

        adminRoundEnd(state, {payload}){},

        adminCardDraw(state, {payload}){},
        adminCardBurn(state, {payload}){},

        adminTableUpdate(state, {payload}){},

        adminTableInfoOn(state, {payload}){state.flags.info = true},
        adminTableInfoOff(state, {payload}){state.flags.info = false},

        adminDrawerBetDetailsOpen(state, {payload}){state.drawers.betDetails = true},
        adminDrawerBetDetailsClose(state, {payload}){state.drawers.betDetails = false},

        adminDrawerUpdateOpen(state, {payload}){state.drawers.manualUpdate = true},
        adminDrawerUpdateClose(state, {payload}){state.drawers.manualUpdate = false},
    },
    extraReducers:{
        [configUpdate]: (state, {payload}) => {
            if(payload.admin) return mergeDeepRight(state, payload.admin)
        }
    }
})

export const { 
    adminGameNew,
    adminGameCancel,
    adminGameStart,
    adminGameElect,
    adminGameSettle,

    adminRoundEnd,

    adminCardDraw,
    adminCardBurn,

    adminTableUpdate,
    adminTableInfoOn,
    adminTableInfoOff,

    adminDrawerBetDetailsOpen,
    adminDrawerBetDetailsClose,

    adminDrawerUpdateOpen,
    adminDrawerUpdateClose,

} = adminSlice.actions
export default adminSlice.reducer