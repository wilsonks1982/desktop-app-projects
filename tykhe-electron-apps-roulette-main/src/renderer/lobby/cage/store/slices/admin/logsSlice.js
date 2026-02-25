import { createSlice } from "@reduxjs/toolkit"

const logsSlice = createSlice({
    name: 'logs',
    initialState: [],
    reducers: {
        logsSet(state, {payload}) {return [...payload]},
    },
})


export const {logsSet} = logsSlice.actions
export default logsSlice.reducer