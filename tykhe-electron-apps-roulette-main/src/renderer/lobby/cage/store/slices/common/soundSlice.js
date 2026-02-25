import { createSlice } from "@reduxjs/toolkit";


const soundSlice = createSlice({
    name: 'sound',
    initialState: [],
    reducers: {
        soundPlay(state, action){},
        soundStop(state, action){},
    }
})

export const { soundPlay, soundStop } = soundSlice.actions
export default soundSlice.reducer