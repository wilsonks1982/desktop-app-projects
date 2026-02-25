import { createSlice } from "@reduxjs/toolkit";

const INITIAL_STATE = {
    frequency: null,
    tickerValue: 0,
    betValue: null
  };

const jackpotSlice = createSlice({
    name: 'jackpot',
    initialState: INITIAL_STATE,
    reducers: {
        jackpotRequest(state, {payload}){},
        jackpotSuccess(state, {payload}){},
        jackpotFailure(state, {payload}){},
        jackpotError(state, {payload}){},
        jackpotSet(state, {payload}){
            return { 
                ...state,
                ...payload
            }
        },
    }
})
const {actions, reducer} = jackpotSlice
export {actions}
export const {
    jackpotRequest,
    jackpotSuccess,
    jackpotFailure,
    jackpotError,
    jackpotSet
  } = jackpotSlice.actions
export default jackpotSlice.reducer