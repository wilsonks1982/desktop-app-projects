import { createSlice } from "@reduxjs/toolkit";
import { mergeDeepRight } from "ramda";


const configSlice = createSlice({
    name: 'config',
    initialState: {},
    reducers: {
        configRequest(state, action) {},
        configSuccess(state, action) {},
        configFailure(state, action) {},
        configSet(state, {payload}) {
            state.authParams = payload.authParams
            state.definitions = payload.definitions
            state.skin = payload.skin
            state.preloader = payload.preloader
            state.gameTypes = payload.gameTypes
            state.errorCode = payload.errorCode
            state.general = payload.general
        },
        configUpdate(state, {payload}) {
            return {
                ...state,
                ...payload
            }
        },
        authParamsSet(state, {payload}) {state.authParams = payload },
        definitionsSet(state, {payload}) {state.definitions = payload },
        preloaderSet(state, {payload}) {state.preloader = payload },
        skinSet(state, {payload}) {state.skin = payload },
        formatSet(state, {payload}) {state.format = payload },
        errorCodeSet(state, {payload}) {state.errorCode = payload },

        authRequest(state, action) {},
        authFailure(state, action) {},
        authSuccess(state, action) {},
    }
})

const {actions, reducer} = configSlice
export {actions}
export const { 
    configRequest,
    configSet, 
    configUpdate, 
    authParamsSet, 
    definitionsSet, 
    preloaderSet, 
    skinSet, 
    formatSet, 
    errorCodeSet,
    configSuccess,
    configFailure,

    authRequest,
    authFailure,
    authSuccess,
    
} = configSlice.actions

export default configSlice.reducer