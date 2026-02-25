import { createSlice } from "@reduxjs/toolkit";


const socketSlice = createSlice({
    name: 'socket',
    initialState: {
        status: "KO", 
        msgs: [],
    },
    reducers: {
        socketRequest(state, action) { 
            state.status = "Trying",
            state.msgs = [...state.msgs, action].slice(Math.max([...state.msgs, action].length - 100, 0))
        },
        socketSuccess(state, action) { 
            state.status = "OK",
            state.msgs = [...state.msgs, action].slice(Math.max([...state.msgs, action].length - 100, 0))
        },
        socketFailure(state, action) { 
            state.status = "Failed",
            state.msgs = [...state.msgs, action].slice(Math.max([...state.msgs, action].length - 100, 0))
        },
        socketError(state, action) { 
            state.status = "Error",
            state.msgs = [...state.msgs, action].slice(Math.max([...state.msgs, action].length - 100, 0))
        },
        socketSet(state, action) { 
            state.msgs = [...state.msgs, action].slice(Math.max([...state.msgs, action].length - 100, 0))
        },
        socketClose(state, action) { 
            state.status = "KO",
            state.msgs = [...state.msgs, action].slice(Math.max([...state.msgs, action].length - 100, 0))
        },

        socketSend(state, action) { 
            state.msgs = [...state.msgs, action].slice(Math.max([...state.msgs, action].length - 100, 0))
        },
        socketReceive(state, action) { 
            state.msgs = [...state.msgs, action].slice(Math.max([...state.msgs, action].length - 100, 0))
        },
        socketMessage(state, action) { 
            state.msgs = [...state.msgs, action].slice(Math.max([...state.msgs, action].length - 100, 0))
        },
    }
})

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