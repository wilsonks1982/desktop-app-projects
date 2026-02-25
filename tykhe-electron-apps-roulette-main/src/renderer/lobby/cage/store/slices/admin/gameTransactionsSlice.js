import { createSlice } from "@reduxjs/toolkit";


const gameTransactionsSlice = createSlice({
    name: 'gameTransactions',
    initialState: [],
    reducers: {
        gameTransactionsSet(state, {payload}) {return [...payload]},
        gameTransactionsAdd(state, {payload}) {return [payload, ...state ] },
        gameTransactionsClear(state, {payload}) {},
    }
})

export const {
    gameTransactionsSet, 
    gameTransactionsAdd,
    gameTransactionsClear
} = gameTransactionsSlice.actions
export default gameTransactionsSlice.reducer