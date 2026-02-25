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



/*
A Sample Result is below
{
    "roundId" : 205,
    "isPlayerPair" : false,
    "isBankerPair" : false,
    "isNaturalHand" : false,
    "isSuitedTie" : false,
    "BankerCards" : [ {
      "CardName" : "7h",
      "CardValue" : 7,
      "squeezed" : false
    }, {
      "CardName" : "6d",
      "CardValue" : 6,
      "squeezed" : false
    }, {
      "CardName" : "8d",
      "CardValue" : 8,
      "squeezed" : false
    } ],
    "PlayerCards" : [ {
      "CardName" : "6c",
      "CardValue" : 6,
      "squeezed" : false
    }, {
      "CardName" : "7h",
      "CardValue" : 7,
      "squeezed" : false
    }, {
      "CardName" : "9s",
      "CardValue" : 9,
      "squeezed" : false
    } ],
    "playerHandValue" : 2,
    "bankerHandValue" : 1,
    "CardHandValue" : 2,
    "WinningHand" : "Player"
  }

  */
function BaccaratGameResult({
    rowData
}) {
    const { gameName, gameResult } = rowData
    const {
        roundId, 
        isPlayerPair, 
        isBankerPair, 
        isNaturalHand,
        isSuitedTie,
        BankerCards,
        PlayerCards,
        playerHandValue,
        bankerHandValue,
        CardHandValue,
        WinningHand
    } = JSON.parse(gameResult)

    const playerCards =
        <Flex > 
            {PlayerCards.map((card, index) => <Card key={index} name={card.CardName} width={30} height={40} />)}
        </Flex>
    const bankerCards =
        <Flex> 
            {BankerCards.map((card, index) => <Card key={index} name={card.CardName} width={30} height={40} />)}
        </Flex>
    return (
        <Popover placement='right' >
            <PopoverTrigger>
            {WinningHand == 'Banker'  
                ? <Button style={{height: 'fit-content'}} fontSize={'14'} fontWeight={'bold'} colorScheme='red' size={'sm'} height={'6'}>{WinningHand}({CardHandValue})</Button>
                : <Button style={{height: 'fit-content'}} fontSize={'14'} fontWeight={'bold'} colorScheme='blue' size={'sm'} height={'6'}>{WinningHand}({CardHandValue})</Button>
            }
            </PopoverTrigger>
            <PopoverContent width={'md'}>
                <PopoverArrow />
                <PopoverCloseButton />
                <PopoverHeader style={{fontSize: '23px', backgroundColor: "#805AD5", color: "#FFF"}}>{gameName} Result</PopoverHeader>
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
                                    <Td style={{fontWeight: 'bold', width: '32%'}}>Player Cards({playerHandValue})</Td>
                                    <Td>{playerCards}</Td>
                                </Tr>
                                <Tr>
                                    <Td style={{fontWeight: 'bold'}}>Banker Cards({bankerHandValue})</Td>
                                    <Td>{bankerCards}</Td>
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

export default BaccaratGameResult
