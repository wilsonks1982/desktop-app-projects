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




function ABBet({
    rowData
}) {
    const { gameName, betDetails } = rowData
    const { AndarBet, BaharBet, SideBets: { Joker_1_5, Joker_6_10, Joker_11_15, Joker_16_25, Joker_26_30, Joker_31_35, Joker_36_40, Joker_41 } } = betDetails
    const betAmount = AndarBet + BaharBet + Joker_1_5 + Joker_6_10 + Joker_11_15 + Joker_16_25 + Joker_26_30 + Joker_31_35 + Joker_36_40 + Joker_41


    return (
        <Popover placement='right'>
            <PopoverTrigger>
                <Button colorScheme='yellow' style={{height: 'fit-content'}} size={'sm'}>{formatRupee(betAmount)}</Button>
            </PopoverTrigger>
            <PopoverContent>
                <PopoverArrow />
                <PopoverCloseButton />
                <PopoverHeader style={{fontSize: '23px', backgroundColor: '#ECC94B'}}>{gameName} Bet</PopoverHeader>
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
                                    <Td style={{fontWeight: 'bold', paddingTop: '0px', paddingBottom: '0px'}}>AndarBet</Td>
                                    <Td style={{paddingTop: '0px', paddingBottom: '0px'}}>{formatRupee(AndarBet)}</Td>
                                </Tr>
                                <Tr>
                                    <Td style={{fontWeight: 'bold', paddingTop: '0px', paddingBottom: '0px'}}>BaharBet</Td>
                                    <Td style={{paddingTop: '0px', paddingBottom: '0px'}}>{formatRupee(BaharBet)}</Td>
                                </Tr>
                                <Tr>
                                    <Td style={{paddingTop: '0px', paddingBottom: '0px'}}>Joker_1_5</Td>
                                    <Td style={{paddingTop: '0px', paddingBottom: '0px'}}>{formatRupee(Joker_1_5)}</Td>
                                </Tr>
                                <Tr>
                                    <Td style={{paddingTop: '0px', paddingBottom: '0px'}}>Joker_6_10</Td>
                                    <Td style={{paddingTop: '0px', paddingBottom: '0px'}}>{formatRupee(Joker_6_10)}</Td>
                                </Tr>
                                <Tr>
                                    <Td style={{paddingTop: '0px', paddingBottom: '0px'}}>Joker_11_15</Td>
                                    <Td style={{paddingTop: '0px', paddingBottom: '0px'}}>{formatRupee(Joker_11_15)}</Td>
                                </Tr>
                                <Tr>
                                    <Td style={{paddingTop: '0px', paddingBottom: '0px'}}>Joker_16_25</Td>
                                    <Td style={{paddingTop: '0px', paddingBottom: '0px'}}>{formatRupee(Joker_16_25)}</Td>
                                </Tr>
                                <Tr>
                                    <Td style={{paddingTop: '0px', paddingBottom: '0px'}}>Joker_26_30</Td>
                                    <Td style={{paddingTop: '0px', paddingBottom: '0px'}}>{formatRupee(Joker_26_30)}</Td>
                                </Tr>
                                <Tr>
                                    <Td style={{paddingTop: '0px', paddingBottom: '0px'}}>Joker_31_35</Td>
                                    <Td style={{paddingTop: '0px', paddingBottom: '0px'}}>{formatRupee(Joker_31_35)}</Td>
                                </Tr>
                                <Tr>
                                    <Td style={{paddingTop: '0px', paddingBottom: '0px'}}>Joker_36_40</Td>
                                    <Td style={{paddingTop: '0px', paddingBottom: '0px'}}>{formatRupee(Joker_36_40)}</Td>
                                </Tr>
                                <Tr>
                                    <Td style={{paddingTop: '0px', paddingBottom: '0px'}}>Joker_41</Td>
                                    <Td style={{paddingTop: '0px', paddingBottom: '0px'}}>{formatRupee(Joker_41)}</Td>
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

export default ABBet
