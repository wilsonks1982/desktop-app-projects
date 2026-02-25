import { createSlice } from "@reduxjs/toolkit";


const appSlice = createSlice({
    name: 'app',
    initialState: {},
    reducers: {
        appStart(state, { payload }) { },
        appStop(state, { payload }) { },
        appPause(state, { payload }) { },
        appResume(state, { payload }) { },
    }
})
const {actions, reducer} = appSlice
export {actions}
export const {appStart, appStop, appPause, appResume  } = appSlice.actions
export default appSlice.reducer