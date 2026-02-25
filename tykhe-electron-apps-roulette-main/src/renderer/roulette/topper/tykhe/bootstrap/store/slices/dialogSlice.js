import { createSlice } from "@reduxjs/toolkit";


const dialogSlice = createSlice({
    name: 'dialog',
    initialState: null,
    reducers: {
        dialogAdd(state, {payload}) {return payload},
        dialogRemove(state, {payload}) {return null}
    }
})

const { actions, reducer} = dialogSlice
export {actions}
export const {dialogAdd, dialogRemove} = dialogSlice.actions
export default dialogSlice.reducer