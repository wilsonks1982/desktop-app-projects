import { createSlice } from "@reduxjs/toolkit";


const socketSlice = createSlice({
    name: 'socket',
    initialState: [],
    reducers: {
        socketRequest(state, action) { return [...state, action].slice(Math.max([...state, action].length - 10, 0)) },
        socketSuccess(state, action) { return [...state, action].slice(Math.max([...state, action].length - 10, 0)) },
        socketFailure(state, action) { return [...state, action].slice(Math.max([...state, action].length - 10, 0)) },
        socketError(state, action) { return [...state, action].slice(Math.max([...state, action].length - 10, 0)) },
        socketSet(state, action) { return [...state, action].slice(Math.max([...state, action].length - 10, 0)) },
        socketClose(state, action) { return [...state, action].slice(Math.max([...state, action].length - 10, 0)) },

        socketSend(state, action) { return [...state, action].slice(Math.max([...state, action].length - 10, 0)) },
        socketReceive(state, action) { return [...state, action].slice(Math.max([...state, action].length - 10, 0)) },
        socketMessage(state, action) { return [...state, action].slice(Math.max([...state, action].length - 10, 0)) },
    }
})

const {actions, reducer} = socketSlice
export {actions}
export const {
    socketRequest,
    socketSuccess,
    socketFailure,
    socketError,
    socketSet,
    socketClose,

    socketSend,
    socketReceive,
    socketMessage,

  } = socketSlice.actions
export default socketSlice.reducer