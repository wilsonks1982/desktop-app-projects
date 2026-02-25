import { propOr } from "ramda";
import { createSelector } from "reselect";

const defaultObjectValue = {};
const defaultArrayValue = [];

export * from './pfm'

export const logsSelector = propOr([], "logs")
export const tableSelector = propOr({}, "table")
export const playersSelector = propOr([], "players")
export const seatsSelector = propOr([], "seats")
export const operationsSelector = propOr([], "operations")
export const transactionsSelector = propOr([], "moneyTransactions")
export const gameTransactionsSelector = propOr([], "gameTransactions")
export const roundTransactionsSelector = propOr([], "roundRecords")

export const infoLogsSelector = createSelector(logsSelector,(logs) => logs.filter(log => log.logType == "info"))
export const warningLogsSelector = createSelector(logsSelector,(logs) => logs.filter(log => log.logType == "warning"))
export const errorLogsSelector = createSelector(logsSelector,(logs) => logs.filter(log => log.logType == "error"))


export const betValueSumSeatsSelector = createSelector(
    seatsSelector, 
    seats => 
        seats.map(({betList = [], ...rest}) => (
            betList.reduce((res, bet) => res + bet.betValue, 0)
        ))
)

export const foldBetValueSumSeatsSelector = createSelector(
    betValueSumSeatsSelector,
    sumValues => 
        sumValues.reduce((res, sumValue) => res + sumValue, 0)
)

export const moneyTransactionsSelector = createSelector(transactionsSelector, (transactions) => transactions.filter(trans => trans.MessageType.includes("SUCCESS")) )
export const betTransactionsSelector = createSelector(gameTransactionsSelector, (transactions) => transactions.filter(trans => trans.transType == "Bet") )
export const winTransactionsSelector = createSelector(gameTransactionsSelector, (transactions) => transactions.filter(trans => (trans.transType == "Win") || (trans.transType == "NoWin")) )
export const noWinTransactionsSelector = createSelector(gameTransactionsSelector, (transactions) => transactions.filter(trans => trans.transType == "NoWin") )
