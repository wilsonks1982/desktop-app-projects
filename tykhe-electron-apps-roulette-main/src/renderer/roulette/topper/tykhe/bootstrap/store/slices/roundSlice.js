import { createSlice } from "@reduxjs/toolkit";


const roundSlice = createSlice({
    name: 'round',
    initialState: {
        roundStatus: 'CONNECTING...'
    },
    reducers: {
        roundSet(state, { payload }) { return {...state, ...payload} },
    }
})
const {actions, reducer} = roundSlice
export {actions}
export const { roundSet } = roundSlice.actions
export default roundSlice.reducer