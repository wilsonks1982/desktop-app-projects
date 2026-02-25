import { createSlice } from "@reduxjs/toolkit";


const lobbySlice = createSlice({
    name: 'lobby',
    initialState: {
        open: false,
        loading: false,
        tables: {}
    },
    reducers: {
        lobbyToggle(state, {payload}) {return {...state}},
        lobbyPatch(state, {payload}) {return {...state, ...payload}},
        lobbyOpen(state, action) {state.open = true},
        lobbyClose(state, action) {state.open = false},
        lobbyNavigate(state, {payload}) {return {...state}},
        lobbyRedirect(state, {payload}) {return {...state}},
        lobbySend(state, {payload}) {return {...state}},
        lobbyPost(state, {payload}) {return {...state}},

    }
})
const { actions, reducer} = lobbySlice
export {actions}
export const {lobbyToggle, lobbyOpen, lobbyClose, lobbyPatch, lobbyNavigate, lobbyRedirect, lobbySend, lobbyPost  } = lobbySlice.actions
export default lobbySlice.reducer