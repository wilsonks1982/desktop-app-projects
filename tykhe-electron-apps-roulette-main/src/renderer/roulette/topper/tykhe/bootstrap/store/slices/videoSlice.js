import { createSlice } from "@reduxjs/toolkit";


const videoSlice = createSlice({
    name: 'video',
    initialState: {
        reconnect: 0,
        angle: 'front',
        selectedStreamQuality: null
      },
    reducers: {
        videoRequest(state, {payload}){},
        videoFailure(state, {payload}) {},
        videoSuccess(state, {payload}) {},
        videoSet(state, { payload }) { return {...state, ...payload} },
        videoSelectAngle(state, { payload: angle }) { return {...state, angle} },
        videoReady(state, {payload}) {return { ...state, ready: true, destroyed: false, reconnect: 0}},
        videoInit(state, {payload}){},
        videoPlay(state, {payload}) {return { ...state, error: null, warning: null, loading: false, pause: null, reconnect: 0}},
        videoPause(state, {
            payload: {
              VideoPlayer,
              ...payload
            } = {}
        }) {return { ...state, loading: false, pause: payload}},
        videoStop(state, {payload}){},
        videoBuffer(state, {payload}){},
        videoError(state, {payload}){},
        videoDestroy(state, {payload}) {return { ...state, destroyed: true, ready: false, reconnect: 1}},
        videoReconnect(state, {payload}) {return { ...state, reconnect: state.reconnect + 1}},
        videoDisconnect(state, {payload}) {return { ...state, reconnect: 0}},
        videoShouldStop(state, {payload}){},
        videoResume(state, {payload}){},

    }
})
const {actions, reducer} = videoSlice
export {actions}
export const {
    videoRequest,
    videoFailure,
    videoSuccess,

    videoSet, 
    videoSelectAngle,
    videoReady,
    videoInit,
    videoPlay,
    videoPause,
    videoStop,
    videoBuffer,
    videoError,

    videoDestroy,
    videoReconnect,
    videoDisconnect,

    videoShouldStop,
    videoResume,

} = videoSlice.actions
export default videoSlice.reducer