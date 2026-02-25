import { createSlice } from "@reduxjs/toolkit";


const analyticsSlice = createSlice({
    name: 'analytics',
    initialState: [],
    reducers: {
        analyticsPush(state, action) { return [...state, action] },
    }
})

export const { analyticsPush  } = analyticsSlice.actions
export default analyticsSlice.reducer