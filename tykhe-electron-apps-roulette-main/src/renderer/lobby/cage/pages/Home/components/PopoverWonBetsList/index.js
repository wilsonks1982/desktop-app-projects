import React from 'react'
import {
    Popover,
    PopoverTrigger,
    PopoverContent,
    PopoverHeader,
    PopoverBody,
    PopoverFooter,
    PopoverArrow,
    PopoverCloseButton,
    PopoverAnchor,
    IconButton,
    Button
} from '@chakra-ui/react'
import { InfoOutlineIcon } from '@chakra-ui/icons'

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
import { formatRupee } from '../../../../utils/functions/formatRupee'
import PopoverWin from '../PopoverWin'


const getAndarBaharTotalWin = (win) => {
    const { AndarBet, BaharBet, SideBets: { Joker_1_5, Joker_6_10, Joker_11_15, Joker_16_25, Joker_26_30, Joker_31_35, Joker_36_40, Joker_41 } } = win
    const winAmount = AndarBet + BaharBet + Joker_1_5 + Joker_6_10 + Joker_11_15 + Joker_16_25 + Joker_26_30 + Joker_31_35 + Joker_36_40 + Joker_41
    return winAmount
}

const getBaccaratTotalWin = (win) => {
    const { BankerBet, PlayerBet, TieBet, SideBets: { PlayerPair, BankerPair, PerfectPair, EitherPair  } } = win
    const winAmount = BankerBet + PlayerBet + TieBet + PlayerPair + BankerPair + PerfectPair + EitherPair
    return winAmount
}

//For Roulette, its an array 
const getRouletteTotalWin = (winArr) => {
    const winAmount = winArr.map((item) => item.WinAmount).reduce((acc, item) => acc + item, 0)
    return winAmount
}

function PopoverWonBetsList({
    rowData
}) {
    const { gameName, playerWonBetsList } = rowData
    const playerWonBetsListJson = JSON.parse(playerWonBetsList)
    const reducePlayerWonBets = playerWonBetsListJson
    .map((item) => {
        /* 
            Please note that,
            item[0] - is the player Id
            item[1] - is the Bet Won
        */
        switch (gameName) {
            case "AndarBahar":
                return getAndarBaharTotalWin(item[1])
            case "Baccarat":
                return getBaccaratTotalWin(item[1])   
            case "Auto Roulette":
                return getRouletteTotalWin(item[1]) 
            default:
                return 0
        }
    })
    .reduce((result, item) => {
        return result + item
    }, 0)

    return (
        <Popover placement='right'>
            <PopoverTrigger>
                {reducePlayerWonBets != 0 
                    ? <Button fontSize={'12'} size={'sm'} height={'6'}>{ reducePlayerWonBets }</Button>
                    : <Button fontSize={'12'} isDisabled={true} size={'sm'} height={'6'}>{ reducePlayerWonBets }</Button>
                }
            </PopoverTrigger>
            <PopoverContent>
                <PopoverArrow />
                <PopoverCloseButton />
                <PopoverHeader style={{ fontSize: '23px' }}>Players Won Bets</PopoverHeader>
                <PopoverBody>
                    <TableContainer>
                        <Table size={'sm'}>
                            <Thead>
                                <Tr>
                                    <Th style={{ fontSize: '15px' }}>Player Id</Th>
                                    <Th style={{ fontSize: '15px' }}>Amount</Th>
                                </Tr>
                            </Thead>
                            <Tbody>
                                {playerWonBetsListJson.map((item, index) => {
                                    return <Tr key={index}>
                                        <Td style={{ fontWeight: 'bold' }}>{item[0]}</Td>
                                        <Td> <PopoverWin rowData={{gameName: gameName, winDetails: item[1]}} /> </Td>
                                    </Tr>
                                })
                                }
                            </Tbody>
                            <Tfoot>
                                <Tr>
                                    <Th style={{ fontSize: '14px' }}>Total</Th>
                                    <Th style={{ fontSize: '14px' }}>{ }</Th>
                                </Tr>
                            </Tfoot>
                        </Table>
                    </TableContainer>
                </PopoverBody>
            </PopoverContent>
        </Popover>
    )
}

export default PopoverWonBetsList
