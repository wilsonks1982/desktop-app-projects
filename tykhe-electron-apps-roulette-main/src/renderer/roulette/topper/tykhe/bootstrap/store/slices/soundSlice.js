import { createSlice } from "@reduxjs/toolkit";


const soundSlice = createSlice({
    name: 'sound',
    initialState: [],
    reducers: {
        soundPlay(state, action){},
        soundStop(state, action){},
    }
})
const {actions, reducer} = soundSlice
export {actions}
export const { soundPlay, soundStop } = soundSlice.actions
export default soundSlice.reducer