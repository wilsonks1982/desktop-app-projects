import { createSlice } from "@reduxjs/toolkit";


const userSlice = createSlice({
    name: 'user',
    initialState: {},
    reducers: {
        userSet(state, {payload}) {return {...state, ...payload}}
    }
})

export const { userSet} = userSlice.actions
export default userSlice.reducer