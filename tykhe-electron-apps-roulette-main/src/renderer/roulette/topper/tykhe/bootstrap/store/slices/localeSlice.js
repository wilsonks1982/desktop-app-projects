import { createSlice } from "@reduxjs/toolkit";


const localeSlice = createSlice({
    name: 'locale',
    initialState: {},
    reducers: {
        localeSet(state, { payload }) { return payload },
        localeChange(state, { payload }) { },
    }
})
const {actions, reducer} = localeSlice
export {actions}
export const { localeSet, localeChange } = localeSlice.actions
export default localeSlice.reducer