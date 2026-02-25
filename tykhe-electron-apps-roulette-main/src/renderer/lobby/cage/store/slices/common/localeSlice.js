import { createSlice } from "@reduxjs/toolkit";


const localeSlice = createSlice({
    name: 'locale',
    initialState: {},
    reducers: {
        localeSet(state, { payload }) { return payload },
    }
})

export const { localeSet } = localeSlice.actions
export default localeSlice.reducer