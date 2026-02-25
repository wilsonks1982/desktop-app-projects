import { createSlice } from "@reduxjs/toolkit";


const chatSlice = createSlice({
    name: 'chat',
    initialState: {},
    reducers: {
        chatMessageRead(state, { payload }) { return {...state} },
        chatMessageRequest(state, { payload }) { return {...state} },
        chatMessageSuccess(state, { payload }) { return {...state} },
        chatMessageFailure(state, { payload }) { return {...state} },
        chatMessageSet(state, { payload }) { return {...state} },

        chatRoomJoinRequest(state, { payload }) { return {...state} },
        chatRoomJoinSuccess(state, { payload }) { return {...state} },
        chatRoomJoinFailure(state, { payload }) { return {...state} },
        chatRoomJoinSet(state, { payload }) { return {...state} },

        chatRoomLeaveRequest(state, { payload }) { return {...state} },
        chatRoomLeaveSuccess(state, { payload }) { return {...state} },
        chatRoomLeaveFailure(state, { payload }) { return {...state} },
        chatRoomLeaveSet(state, { payload }) { return {...state} },

        chatRosterUpdateRequest(state, { payload }) { return {...state} },
        chatRosterUpdateSuccess(state, { payload }) { return {...state} },
        chatRosterUpdateFailure(state, { payload }) { return {...state} },
        chatRosterUpdateSet(state, { payload }) { return {...state} },

        chatMuteSet(state, { payload }) { return {...state} },
        chatMuteToggle(state, { payload }) { return {...state} },
    }
})

const {actions, reducer} = chatSlice
export {actions}
export const { 
    chatMessageRead,
    chatMessageRequest,
    chatMessageSuccess,
    chatMessageFailure,
    chatMessageSet,

    chatRoomJoinRequest,
    chatRoomJoinSuccess,
    chatRoomJoinFailure,
    chatRoomJoinSet,

    chatRoomLeaveRequest,
    chatRoomLeaveSuccess,
    chatRoomLeaveFailure,
    chatRoomLeaveSet,

    chatRosterUpdateRequest,
    chatRosterUpdateSuccess,
    chatRosterUpdateFailure,
    chatRosterUpdateSet,

    chatMuteSet,
    chatMuteToggle,

} = chatSlice.actions
export default chatSlice.reducer