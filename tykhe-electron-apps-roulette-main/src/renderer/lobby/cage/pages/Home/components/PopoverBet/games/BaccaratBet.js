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
import { formatRupee } from '../../../../../utils/functions/formatRupee'


/*
Sample Below
{"TieBet":0,"BankerBet":100,"PlayerBet":0,"SideBets":{"PlayerPair":0,"BankerPair":0,"PerfectPair":0,"EitherPair":0}}
*/


function BaccaratBet({
    rowData
}) {
    const { gameName, betDetails } = rowData
    const { BankerBet, PlayerBet, TieBet, SideBets: { PlayerPair, BankerPair, PerfectPair, EitherPair  } } = betDetails
    const betAmount = BankerBet + PlayerBet + TieBet + PlayerPair + BankerPair + PerfectPair + EitherPair


    return (
        <Popover placement='right'>
            <PopoverTrigger>
                <Button colorScheme='purple' style={{height: 'fit-content'}} size={'sm'}>{formatRupee(betAmount)}</Button>
            </PopoverTrigger>
            <PopoverContent>
                <PopoverArrow />
                <PopoverCloseButton />
                <PopoverHeader style={{fontSize: '23px', backgroundColor: "#805AD5", color: "#FFF"}}>{gameName} Bet</PopoverHeader>
                <PopoverBody>
                    <TableContainer>
                        <Table size={'sm'}>
                            <Thead>
                                <Tr>
                                    <Th style={{fontSize: '15px'}}>Bet Pocket</Th>
                                    <Th style={{fontSize: '15px'}}>Amount</Th>
                                </Tr>
                            </Thead>
                            <Tbody>
                                <Tr>
                                    <Td style={{fontWeight: 'bold', paddingTop: '0px', paddingBottom: '0px'}}>PlayerBet</Td>
                                    <Td style={{paddingTop: '0px', paddingBottom: '0px'}}>{formatRupee(PlayerBet)}</Td>
                                </Tr>
                                <Tr>
                                    <Td style={{fontWeight: 'bold', paddingTop: '0px', paddingBottom: '0px'}}>BankerBet</Td>
                                    <Td style={{paddingTop: '0px', paddingBottom: '0px'}}>{formatRupee(BankerBet)}</Td>
                                </Tr>
                                <Tr>
                                    <Td style={{fontWeight: 'bold', paddingTop: '0px', paddingBottom: '0px'}}>TieBet</Td>
                                    <Td style={{paddingTop: '0px', paddingBottom: '0px'}}>{formatRupee(TieBet)}</Td>
                                </Tr>
                                <Tr>
                                    <Td style={{paddingTop: '0px', paddingBottom: '0px'}}>PlayerPair</Td>
                                    <Td style={{paddingTop: '0px', paddingBottom: '0px'}}>{formatRupee(PlayerPair)}</Td>
                                </Tr>
                                <Tr>
                                    <Td style={{paddingTop: '0px', paddingBottom: '0px'}}>BankerPair</Td>
                                    <Td style={{paddingTop: '0px', paddingBottom: '0px'}}>{formatRupee(BankerPair)}</Td>
                                </Tr>
                                <Tr>
                                    <Td style={{paddingTop: '0px', paddingBottom: '0px'}}>EitherPair</Td>
                                    <Td style={{paddingTop: '0px', paddingBottom: '0px'}}>{formatRupee(EitherPair)}</Td>
                                </Tr>
                                <Tr>
                                    <Td style={{paddingTop: '0px', paddingBottom: '0px'}}>PerfectPair</Td>
                                    <Td style={{paddingTop: '0px', paddingBottom: '0px'}}>{formatRupee(PerfectPair)}</Td>
                                </Tr>
                            </Tbody>
                            <Tfoot>
                                <Tr>
                                    <Th style={{fontSize: '14px'}}>Total</Th>
                                    <Th style={{fontSize: '14px'}}>{formatRupee(betAmount)}</Th>
                                </Tr>
                            </Tfoot>
                        </Table>
                    </TableContainer>
                </PopoverBody>
            </PopoverContent>
        </Popover>
    )
}

export default BaccaratBet
