import { createSlice } from "@reduxjs/toolkit";


const headerSlice = createSlice({
    name: 'header',
    initialState: {},
    reducers: {
        fullscreenRequest(state, { payload }) {},
        fullscreenSuccess(state, { payload }) {},
        fullscreenFailure(state, { payload }) {},
        fullscreenSet(state, { payload }) {},
    }
})
const {actions, reducer} = headerSlice
export {actions}
export const { fullscreenRequest, fullscreenSuccess, fullscreenFailure, fullscreenSet } = headerSlice.actions
export default headerSlice.reducer