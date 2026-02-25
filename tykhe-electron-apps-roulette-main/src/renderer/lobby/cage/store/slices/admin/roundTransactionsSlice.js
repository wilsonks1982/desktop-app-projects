import { createSlice } from "@reduxjs/toolkit";


const roundRecordsSlice = createSlice({
    name: 'roundRecords',
    initialState: [],
    reducers: {
        roundRecordsSet(state, { payload }) { return [...payload] },
        roundRecordsAdd(state, { payload }) { return [payload, ...state] },
        roundRecordsClear(state, {payload}) { return [] },
    }
})

export const { roundRecordsSet, roundRecordsAdd, roundRecordsClear } = roundRecordsSlice.actions
export default roundRecordsSlice.reducer