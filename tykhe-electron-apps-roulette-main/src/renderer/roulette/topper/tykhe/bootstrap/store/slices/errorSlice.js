import { createSlice } from "@reduxjs/toolkit";


const errorSlice = createSlice({
    name: 'error',
    initialState: {
        code : 0
    },
    reducers: {
        errorSet(state, { payload }) { return payload },
        errorClear(state, { payload }) { return null },
    }
})

const {actions, reducer} = errorSlice
export {actions}
export const { errorSet, errorClear } = errorSlice.actions
export default errorSlice.reducer