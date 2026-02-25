import { createSlice } from "@reduxjs/toolkit";


const tablesSlice = createSlice({
    name: 'tables',
    initialState: [],
    reducers: {
        tableSet(state, { payload }) { return [...payload] },
        tableUpdated(state, { payload }) {
            const {tableId} = payload
            return [...state.filter(entry => entry.tableId != tableId), payload]
        },
    }
})

export const { 
    tableSet,
    tableUpdated,
} = tablesSlice.actions
export default tablesSlice.reducer