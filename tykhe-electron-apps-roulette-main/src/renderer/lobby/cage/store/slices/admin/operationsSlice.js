import { createSlice } from "@reduxjs/toolkit";


const operationsSlice = createSlice({
    name: 'operations',
    initialState: [],
    reducers: {
        operationsSet(state, { payload }) { return [...payload] },
        operationsAdd(state, { payload }) { return [payload, ...state ] },
        operationsClear(state, {payload}){},
    }
})

export const { 
    operationsSet, 
    operationsAdd,
    operationsClear,
} = operationsSlice.actions
export default operationsSlice.reducer