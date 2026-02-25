import { createSlice } from "@reduxjs/toolkit";


const lobbySlice = createSlice({
    name: 'lobby',
    initialState: {
        open: false,
        loading: false,
        tables: {}
    },
    reducers: {
        lobbyOpen(state, action) {state.open = true},
        lobbyClose(state, action) {state.open = false},
        lobbyPatch(state, {payload}) {return {...state, ...payload}}
    }
})

export const {lobbyOpen, lobbyClose, lobbyPatch  } = lobbySlice.actions
export default lobbySlice.reducer