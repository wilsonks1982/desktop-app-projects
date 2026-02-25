import { createSlice } from "@reduxjs/toolkit";


const tableSlice = createSlice({
    name: 'table',
    initialState: {},
    reducers: {
        tableSet(state, { payload }) { return {...state, ...payload} },
        tableUpdate(state, { payload }) {},
        tableUpdated(state, { payload }) {},
    }
})
const {actions, reducer} = tableSlice
export {actions}
export const { 
    tableSet,
    tableUpdate,
    tableUpdated,
} = tableSlice.actions
export default tableSlice.reducer