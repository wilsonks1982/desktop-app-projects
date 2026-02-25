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
import PopoverBet from '../PopoverBet'


const getAndarBaharTotalBet = (bet) => {
    const { AndarBet, BaharBet, SideBets: { Joker_1_5, Joker_6_10, Joker_11_15, Joker_16_25, Joker_26_30, Joker_31_35, Joker_36_40, Joker_41 } } = bet
    const betAmount = AndarBet + BaharBet + Joker_1_5 + Joker_6_10 + Joker_11_15 + Joker_16_25 + Joker_26_30 + Joker_31_35 + Joker_36_40 + Joker_41
    return betAmount
}

const getBaccaratTotalBet = (bet) => {
    const { BankerBet, PlayerBet, TieBet, SideBets: { PlayerPair, BankerPair, PerfectPair, EitherPair  } } = bet
    const betAmount = BankerBet + PlayerBet + TieBet + PlayerPair + BankerPair + PerfectPair + EitherPair
    return betAmount
}

const getRouletteTotalBet = (bet) => {
    const betAmount = bet.map((bet) => bet.betValue).reduce((acc, item) => acc + item, 0)
    return betAmount
}

function PopoverBetsList({
    rowData
}) {
    const { gameName, playerBetsList = [] } = rowData
    const playerBetsListJson = JSON.parse(playerBetsList)

    const reducePlayerBets = playerBetsListJson
    .map((item) => {
        /* 
            Please note that,
            item[0] - is the player Id
            item[1] - is the Bet
        */
        switch (gameName) {
            case "AndarBahar":
                return getAndarBaharTotalBet(item[1])
            case "Baccarat":
                return getBaccaratTotalBet(item[1])    
            case "Auto Roulette":
                return getRouletteTotalBet(item[1])   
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
                {reducePlayerBets != 0 
                    ? <Button fontSize={'12'} size={'sm'} height={'6'}>{ reducePlayerBets }</Button>
                    : <Button fontSize={'12'} isDisabled={true} size={'sm'} height={'6'}>{ reducePlayerBets }</Button>
                }
            </PopoverTrigger>
            <PopoverContent>
                <PopoverArrow />
                <PopoverCloseButton />
                <PopoverHeader style={{ fontSize: '23px' }}>Players Bets</PopoverHeader>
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
                                {playerBetsListJson.map((item, index) => {
                                    return <Tr key={index}>
                                        <Td style={{ fontWeight: 'bold' }}>{item[0]}</Td>
                                        <Td> <PopoverBet rowData={{gameName: gameName, betDetails: item[1]}} /> </Td>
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

export default PopoverBetsList
