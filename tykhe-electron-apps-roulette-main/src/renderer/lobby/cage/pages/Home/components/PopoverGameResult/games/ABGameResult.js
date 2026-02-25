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
    Button,
    Flex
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
import { Card } from '../../../../../primitives'



function ABGameResult({
    rowData
}) {
    const { gameName, gameResult } = rowData
    const {roundId, JokerCard, BaharCards, AndarCards, cardCount, WinningHand} = JSON.parse(gameResult)
    const baharCards =
        <Flex > 
            {BaharCards.map((card, index) => <Card key={index} name={card.CardName} width={18} height={28} />)}
        </Flex>
    const andarCards =
        <Flex> 
            {AndarCards.map((card, index) => <Card key={index} name={card.CardName} width={18} height={28} />)}
        </Flex>
    return (
        <Popover placement='right' >
            <PopoverTrigger>
            {WinningHand == 'Andar'  
                ? <Button style={{height: 'fit-content'}} fontSize={'14'} fontWeight={'bold'} colorScheme='red' size={'sm'} height={'6'}>{WinningHand}({("0" + cardCount).slice(-2)})</Button>
                : <Button style={{height: 'fit-content'}} fontSize={'14'} fontWeight={'bold'} colorScheme='blue' size={'sm'} height={'6'}>{WinningHand}({("0" + cardCount).slice(-2)})</Button>
            }
            </PopoverTrigger>
            <PopoverContent width={'lg'}>
                <PopoverArrow />
                <PopoverCloseButton />
                <PopoverHeader style={{fontSize: '23px', backgroundColor: '#ECC94B'}}>{gameName} Result</PopoverHeader>
                <PopoverBody>
                    <TableContainer>
                        <Table size={'sm'}>
                            {/* <Thead>
                                <Tr>
                                    <Th style={{fontSize: '15px'}}>Item</Th>
                                    <Th style={{fontSize: '15px'}}>Result</Th>
                                </Tr>
                            </Thead> */}
                            <Tbody>

                                <Tr>
                                    <Td style={{fontWeight: 'bold', width: '22%'}}>Joker Card</Td>
                                    <Td>{<Card name={JokerCard} width={18} height={28} />}</Td>
                                </Tr>
                                <Tr>
                                    <Td style={{fontWeight: 'bold'}}>Bahar Cards({BaharCards.length})</Td>
                                    <Td>{baharCards}</Td>
                                </Tr>
                                <Tr>
                                    <Td style={{fontWeight: 'bold'}}>Andar Cards({AndarCards.length})</Td>
                                    <Td>{andarCards}</Td>
                                </Tr>
                                <Tr>
                                    <Td style={{fontWeight: 'bold'}}>Card Count</Td>
                                    <Td>{("0" + cardCount).slice(-2)}</Td>
                                </Tr>
                                <Tr>
                                    <Td style={{fontWeight: 'bold'}}>Winning Hand</Td>
                                    <Td>{WinningHand}</Td>
                                </Tr>
                            </Tbody>
                            {/* <Tfoot>
                                <Tr>
                                    <Th style={{fontSize: '14px'}}></Th>
                                    <Th style={{fontSize: '14px'}}></Th>
                                </Tr>
                            </Tfoot> */}
                        </Table>
                    </TableContainer>
                </PopoverBody>
            </PopoverContent>
        </Popover>
    )
}

export default ABGameResult
