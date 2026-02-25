import { createSlice } from "@reduxjs/toolkit";


const playersSlice = createSlice({
    name: 'players',
    initialState: [],
    reducers: {
        playersSet(state, { payload }) { return [...payload] },
        playersClear(state, { payload }) {},

        playersPlayerAdd(state, {payload}){},
        playersPlayerAdded(state, {payload}){return [payload, ...state]},
        playersPlayerUpdate(state, {payload}){},
        playersPlayerUpdated(state, {type, payload}){
            const foundIndex = state.findIndex(x => x.uid == payload.uid);
            const currentPlayerData = state.find(p => p.uid == payload.uid)
      
            //When you have eliminated all which is impossible, then whatever remains, however improbable, must be the truth.
            if((foundIndex == -1) || (currentPlayerData === undefined)) return state; 
      
            const currentHistory = currentPlayerData.history || []
            const newHistory = [{ index: currentHistory.length + 1, type: type, timestamp:  new Date().toUTCString(),...payload}, ...currentHistory,]
            const newState = [...state]
            newState[foundIndex] = {...payload, history: newHistory}//See payload used here
      
            return newState
        },
        playersPlayerLock(state, {payload}){},
        playersPlayerLocked(state, {payload}){},
        playersPlayerUnlock(state, {payload}){},
        playersPlayerUnlocked(state, {payload}){},
        playersPlayerRemove(state, {payload}){},
        playersPlayerRemoved(state, {payload}){},

        playersBalanceAdd(state, {payload}){},
        playersBalanceRemove(state, {payload}){},
        PlayersBalanceSuccess(state, {payload}){},
        playersBalanceFailure(state, {payload}){},
        playersBalanceUpdate(state, {payload}){},

    }
})

export const { 
    playersSet,
    playersClear,

    playersPlayerAdd,
    playersPlayerAdded,
    playersPlayerUpdate,
    playersPlayerUpdated,
    playersPlayerLock,
    playersPlayerLocked,
    playersPlayerUnlock,
    playersPlayerUnlocked,
    playersPlayerRemove,
    playersPlayerRemoved,

    playersBalanceAdd,
    playersBalanceRemove,
    playersBalanceSuccess,
    playersBalanceFailure,
    playersBalanceUpdate,

} = playersSlice.actions
export default playersSlice.reducer