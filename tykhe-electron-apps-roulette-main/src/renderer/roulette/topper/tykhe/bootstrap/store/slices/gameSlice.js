import { createSlice } from "@reduxjs/toolkit";


const gameSlice = createSlice({
    name: 'game',
    initialState: {
        selectedChip: {},
        started: false
    },
    reducers: {
        gameRequest(state, action){},
        gameSuccess(state, action){},
        gameFailure(state, action){},
        gameSet(state, { payload }) { return {...state, ...payload} },
        gameStart(state, { payload }) { state.started = true },

        selectChipRequest(state, action){},
        selectChipSuccess(state, action){},
        selectChipFailure(state, action){},
        selectChipSet(state, { payload }) { state.selectedChip = payload },
    }
})

const {actions, reducer} = gameSlice
export {actions}
export const {
    gameRequest,
    gameSuccess,
    gameFailure,
    gameSet, 
    gameStart,

    selectChipRequest,
    selectChipSuccess,
    selectChipFailure,
    selectChipSet, 
} = gameSlice.actions

export default gameSlice.reducer