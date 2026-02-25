import { createSlice } from "@reduxjs/toolkit";


const userSlice = createSlice({
    name: 'user',
    initialState: {},
    reducers: {
        userSet(state, {payload}) {return {...state, ...payload}}
    }
})
const {actions, reducer} = userSlice
export {actions}
export const { userSet} = userSlice.actions
export default userSlice.reducer