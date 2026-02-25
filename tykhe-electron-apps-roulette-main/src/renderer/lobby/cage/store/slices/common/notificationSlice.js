import { createSlice } from "@reduxjs/toolkit";


const notificationSlice = createSlice({
    name: 'notification',
    initialState: [],
    reducers: {
        notificationAdd(state, { payload }) { return [payload] },
        notificationRemove([first, ...state], { payload }) { return state },
    }
})

export const { notificationAdd, notificationRemove } = notificationSlice.actions
export default notificationSlice.reducer