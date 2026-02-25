import { createSlice } from "@reduxjs/toolkit";


const settingsSlice = createSlice({
    name: 'settings',
    initialState: [],
    reducers: {
        settingsInit(state, action) { return [...state, action] },
        settingsGet(state, action) { return [...state, action] },
        settingsSet(state, action) { return [...state, action] },
        settingsApply(state, action) { return [...state, action] },
        
        settingsSuccess(state, action) { return [...state, action] },
        settingsFailure(state, action) { return [...state, action] },
        settingsClear(state, action) { return [...state, action] },
    }
})
const {actions, reducer} = settingsSlice
export {actions}
export const { 
    settingsInit,
    settingsGet,
    settingsSet,
    settingsApply,
    settingsSuccess,
    settingsFailure,
    settingsClear
 } = settingsSlice.actions
export default settingsSlice.reducer