import { createSlice } from "@reduxjs/toolkit";
import { TIPS_STATUS } from "../constants/tips";

const {
    INITIAL,
    SUCCESS,
    FAILURE
  } = TIPS_STATUS;

const INITIAL_STATE = {
    loading: false,
    status: INITIAL,
    show: false
  };

const tipsSlice = createSlice({
    name: 'tips',
    initialState: INITIAL_STATE,
    reducers: {
        tipsToggleRequest(state, {payload}){},
        tipsToggleSuccess(state, {payload}){
            return { 
                ...state,
                show: !state.show,
                status: state.show ? INITIAL : state.status
            }
        },
        tipsToggleFailure(state, {payload}){},

        tipsRequest(state, {payload}){state.loading = true; },
        tipsSuccess(state, {payload}){state.loading = false; state.status = SUCCESS},
        tipsFailure(state, {payload}){state.loading = false; state.status = FAILURE},
        tipsSend(state, {payload}){},
        tipsReset(state, {payload}){
            return { 
                ...state,
                ...INITIAL_STATE
            } 
        },
    }
})

const {actions, reducer} = tipsSlice
export {actions}
export const { 
    tipsToggleRequest,
    tipsToggleSuccess,
    tipsToggleFailure,

    tipsRequest,
    tipsSuccess,
    tipsFailure,
    tipsSend,
    tipsReset
} = tipsSlice.actions
export default tipsSlice.reducer