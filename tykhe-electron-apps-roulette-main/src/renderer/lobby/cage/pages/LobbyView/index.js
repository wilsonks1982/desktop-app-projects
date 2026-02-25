import React from 'react'

import {
    Table,
    Thead,
    Tbody,
    Tfoot,
    Tr,
    Th,
    Td,
    TableCaption,
    TableContainer,
} from '@chakra-ui/react'
import { useSelector } from 'react-redux'
import { betTransactionsSelector, operationsSelector, transactionsSelector, winTransactionsSelector } from '../../store/selectors'

const findCurrentBets = (betRecords, uid, roundRecords) => {
    const rounds = roundRecords.map(record => record.roundId)
    
    const currentBets = betRecords.reduce(
        (result, record) => {
            if((record.uid == uid) && (!rounds.includes(record.roundId))) return result + record.amount 
            else return result
        }, 
        0
    )

    return currentBets
}

const findTotalBets = (betRecords, uid, roundRecords) => {
    const rounds = roundRecords.map(record => record.roundId)
    
    const currentBets = betRecords.reduce(
        (result, record) => {
            if((record.uid == uid) && (rounds.includes(record.roundId))) return result + record.amount 
            else return result
        }, 
        0
    )

    return currentBets
}

const findTotalCashIn = (moneyRecords, uid) => {
    const cashInRecords = moneyRecords.filter(x => x.MessageType == "DEPOSIT_SUCCESS")
    const totalCashIn = cashInRecords.reduce(
        (result, item) => {
            if(item.uid == uid) return result + item.amount
            else return result
    }, 0)
    return totalCashIn
}

const findTotalCashOut = (moneyRecords, uid) => {
    const cashOutRecords = moneyRecords.filter(x => x.MessageType == "WITHDRAW_SUCCESS")
    const totalCashOut = cashOutRecords.reduce(
        (result, item) => {
            if(item.uid == uid) return result + item.amount
            else return result
    }, 0)
    return totalCashOut
}


const findLastRoundPlayed = (betRecords, uid) => {
    const index = betRecords.findIndex((currentValue, index, arr) => {
        return currentValue.uid == uid
    }) 

    if(index == -1) {return "-"} else {return betRecords[index].roundId.toString()}
}

const findLastStatus = (operationRecords, uid) => {
    const index = operationRecords.findIndex((currentValue, index, arr) => {
        return currentValue.uid == uid
    }) 

    if(index == -1) {return ""} else {return "*"}
}

function LobbyView() {
    //Loop through players
    const players = useSelector((state) => state.players)
    const betRecords = useSelector( betTransactionsSelector)
    const winRecords = useSelector( winTransactionsSelector)
    const cashRecords = useSelector(transactionsSelector)
    const roundRecords = useSelector((state) => state.roundRecords)
    const operationRecords = useSelector(operationsSelector)

    const records = players.map(player => {
        const totalBet = findTotalBets(betRecords, player.uid, roundRecords)
        const totalWin = findTotalBets(winRecords, player.uid, roundRecords)
        const profit = totalBet - totalWin

        const status = findLastStatus(operationRecords, player.uid)
        return {
            name: `${status}Player${player.uid}`,
            bet: findCurrentBets(betRecords, player.uid, roundRecords),
            credit: player.balance,
            totalBet: totalBet,
            totalWin: totalWin,
            profit: profit,
            cashIn: findTotalCashIn(cashRecords, player.uid),
            cashOut: findTotalCashOut(cashRecords, player.uid),
            lastRound: findLastRoundPlayed(betRecords, player.uid),
        }
    })

    const recordsBetTotal = records.reduce((result, item) => result + item.bet, 0  )
    const recordsCreditTotal = records.reduce((result, item) => result + item.credit, 0  )
    const recordsTotalBetTotal = records.reduce((result, item) => result + item.totalBet, 0  )
    const recordsTotalWinTotal = records.reduce((result, item) => result + item.totalWin, 0  )
    const recordsProfitTotal = records.reduce((result, item) => result + item.profit, 0  )
    const recordsCashInTotal = records.reduce((result, item) => result + item.cashIn, 0  )
    const recordsCashOutTotal = records.reduce((result, item) => result + item.cashOut, 0  )

    return (
        <TableContainer>
            <Table variant='simple' size='lg' style={{ color: 'orange' }}>
                <TableCaption style={{ color: 'orange' }}></TableCaption>
                <Thead>
                    <Tr>
                        <Th style={{ color: 'rgb(255, 255, 255)', fontSize: '1.5rem' }}></Th>
                        <Th style={{ color: 'rgb(255, 255, 255)', fontSize: '1.5rem' }}>Bet</Th>
                        <Th style={{ color: 'rgb(255, 255, 255)', fontSize: '1.5rem' }}>Credit</Th>
                        <Th style={{ color: 'rgb(255, 255, 255)', fontSize: '1.5rem' }}>TotalBet</Th>
                        <Th style={{ color: 'rgb(255, 255, 255)', fontSize: '1.5rem' }}>TotalWin</Th>
                        <Th style={{ color: 'rgb(255, 255, 255)', fontSize: '1.5rem' }}>Profit</Th>
                        <Th style={{ color: 'rgb(255, 255, 255)', fontSize: '1.5rem' }}>Cash In</Th>
                        <Th style={{ color: 'rgb(255, 255, 255)', fontSize: '1.5rem' }}>Cash Out</Th>
                        <Th style={{ color: 'rgb(255, 255, 255)', fontSize: '1.5rem' }}>LastRound</Th>
                    </Tr>
                </Thead>
                <Tbody>
                    {records.map((record) => (
                        <Tr key={record.name}>
                            <Td style={{ color: 'rgb(255, 255, 255)' }}>{record.name}</Td>
                            <Td>{record.bet}</Td>
                            <Td>{record.credit}</Td>
                            <Td>{record.totalBet}</Td>
                            <Td>{record.totalWin}</Td>
                            <Td>{record.profit}</Td>
                            <Td>{record.cashIn}</Td>
                            <Td>{record.cashOut}</Td>
                            <Td>{record.lastRound}</Td>
                        </Tr>

                    ))}

                </Tbody>
                <Tfoot>
                    <Tr>
                        <Th style={{ color: 'yellow', fontSize: '1.5rem'}}>Total</Th>
                        <Th style={{ color: 'yellow', fontSize: '1.5rem'}}>{recordsBetTotal}</Th>
                        <Th style={{ color: 'yellow', fontSize: '1.5rem'}}>{recordsCreditTotal}</Th>
                        <Th style={{ color: 'yellow', fontSize: '1.5rem'}}>{recordsTotalBetTotal}</Th>
                        <Th style={{ color: 'yellow', fontSize: '1.5rem'}}>{recordsTotalWinTotal}</Th>
                        <Th style={{ color: 'yellow', fontSize: '1.5rem'}}>{recordsProfitTotal}</Th>
                        <Th style={{ color: 'yellow', fontSize: '1.5rem'}}>{recordsCashInTotal}</Th>
                        <Th style={{ color: 'yellow', fontSize: '1.5rem'}}>{recordsCashOutTotal}</Th>
                        <Th style={{ color: 'yellow', fontSize: '1.5rem'}}></Th>
                    </Tr>
                </Tfoot>
            </Table>
        </TableContainer>
    )
}

export default LobbyView
