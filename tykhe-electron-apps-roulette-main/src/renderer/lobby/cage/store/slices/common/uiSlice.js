import { createSlice } from "@reduxjs/toolkit";


const uiSlice = createSlice({
    name: 'ui',
    initialState: {},
    reducers: {
        uiSet(state, { payload }) {
            return {
                ...state,
                ...payload
            }
        },
        uiReset(state, { payload }) { },

        uiProgressBarSet(state, { payload }) {
            return {
                ...state,
                progressBar: { ...state.progressBar, ...payload }
            }
        },
        uiProgressBarReset(state, { payload }) { state.progressBar = {} },

        uiMyBetsHighlight(state, { payload: highlighted = true }) {
            return {
                ...state,
                myBets: { ...state.myBets, highlighted }
            }
        },
    }
})

export const {
    uiSet,
    uiReset,

    uiProgressBarSet,
    uiProgressBarReset,

    uiMyBetsHighlight

} = uiSlice.actions
export default uiSlice.reducer