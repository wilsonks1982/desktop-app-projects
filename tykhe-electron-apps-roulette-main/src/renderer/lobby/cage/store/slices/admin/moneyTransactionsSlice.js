import { createSlice } from "@reduxjs/toolkit";


const moneyTransactionsSlice = createSlice({
    name: 'transactions',
    initialState: [],
    reducers: {
        transactionsSet(state, {payload}) {return [...payload]},
        transactionsAdd(state, {payload}) {return [payload, ...state ] },
        transactionsClear(state, {payload}) {return []},
    }
})

export const {
    transactionsSet, 
    transactionsAdd,
    transactionsClear
} = moneyTransactionsSlice.actions
export default moneyTransactionsSlice.reducer