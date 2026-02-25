import { createSlice } from "@reduxjs/toolkit";


const menuSlice = createSlice({
    name: 'menu',
    initialState: {
        open: false,
        widget: {}
    },
    reducers: {
        menuSet(state, { payload }) {return {...state,...payload}},
        menuToggle(state, { payload }) { state.open = !state.open },

        cashierRequest(state, { payload }) { },
        cashierSuccess(state, { payload }) { },
        cashierFailure(state, { payload }) { },
        cashierSet(state, { payload }) { },

        homeRequest(state, { payload }) { },
        homeSuccess(state, { payload }) { },
        homeFailure(state, { payload }) { },
        homeSet(state, { payload }) { },

        responsibleGamingRequest(state, { payload }) { },
        responsibleGamingSuccess(state, { payload }) { },
        responsibleGamingFailure(state, { payload }) { },


    }
})
const {actions, reducer} = menuSlice
export {actions}
export const {
    menuSet,
    menuToggle,

    cashierRequest,
    cashierSuccess,
    cashierFailure,
    cashierSet,

    homeRequest,
    homeSuccess,
    homeFailure,
    homeSet,

    responsibleGamingRequest,
    responsibleGamingFailure,
    responsibleGamingSuccess,

} = menuSlice.actions
export default menuSlice.reducer