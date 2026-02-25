import { createSlice } from "@reduxjs/toolkit";


const analyticsSlice = createSlice({
    name: 'analytics',
    initialState: [],
    reducers: {
        analyticsPush(state, action) { return [...state, action] },
    }
})

const {actions, reducer} = analyticsSlice

export const { analyticsPush  } = actions
export { actions }
export default reducer