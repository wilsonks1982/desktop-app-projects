import { createSlice } from "@reduxjs/toolkit";


const pingSlice = createSlice({
    name: 'ping',
    initialState: [],
    reducers: {
        pingRequest(state, action){},
        pingSuccess(state, action){},
        pingFailure(state, action){},
        pingError(state, action){},
    }
})
const {actions, reducer} = pingSlice
export {actions}
export const { 
    pingRequest,
    pingSuccess,
    pingFailure,
    pingError
} = pingSlice.actions
export default pingSlice.reducer