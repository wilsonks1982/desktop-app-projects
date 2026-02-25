import { createSlice } from "@reduxjs/toolkit";


const playerHistorySlice = createSlice({
    name: 'playerHistory',
    initialState: {},
    reducers: {
        PlayerHistoryRequest(state, action) { },
        PlayerHistoryRequestRound(state, action) { },
        PlayerHistoryFailure(state, action) { },
        PlayerHistorySuccess(state, { payload }) {
            return {
                ...state,
                roundDetails: { ...state.roundDetails },
                ...payload
            }
        },
        PlayerHistorySet(state, action) { },

        RoundDetailsRequest(state, action) { },
        RoundDetailsSuccess(state, { payload }) {
            return {
                ...state,
                roundDetails: { ...state.roundDetails, ...payload }
            }
        },
        RoundDetailsFailure(state, { payload }) {
            return {
                ...state,
                roundDetails: { ...state.roundDetails, ...payload }
            }
        },

    }
})
const {actions, reducer} = playerHistorySlice
export {actions}
export const {
    PlayerHistoryRequest,
    PlayerHistoryRequestRound,
    PlayerHistoryFailure,
    PlayerHistorySuccess,
    PlayerHistorySet,

    RoundDetailsRequest,
    RoundDetailsSuccess,
    RoundDetailsFailure
} = playerHistorySlice.actions
export default playerHistorySlice.reducer