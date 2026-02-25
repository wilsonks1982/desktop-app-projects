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
import { formatRupee } from '../../../../../../utils/functions/formatRupee'


/*
Sample Below
    [{"index":101,"betValue":200,"group":"1","betType":"bet"},{"index":202,"betValue":200,"group":"1","betType":"bet"},{"index":209,"betValue":200,"group":"1","betType":"bet"},{"index":211,"betValue":200,"group":"1","betType":"bet"},{"index":219,"betValue":200,"group":"1","betType":"bet"},{"index":226,"betValue":200,"group":"1","betType":"bet"},{"index":229,"betValue":200,"group":"1","betType":"bet"},{"index":230,"betValue":200,"group":"1","betType":"bet"},{"index":239,"betValue":200,"group":"1","betType":"bet"},{"index":253,"betValue":200,"group":"1","betType":"bet"},{"index":259,"betValue":200,"group":"1","betType":"bet"},{"index":802,"betValue":-200,"group":"1","betType":"bet"}]
*/

//11 + 1                    
const sixLineBets = {600: "[1-6]", 
                     601: "[4-9]", 
                     602: "[7-12]", 
                     603: "[10-15]", 
                     604: "[13-18]", 
                     605: "[16-21]",
                     606: "[19-24]", 
                     607: "[22-27]", 
                     608: "[25-30]", 
                     609: "[28-33]", 
                     610: "[31-36]",
                     690: "[0,37,1,2,3]"}

function Line({
    betDetails,
    totalBet
}) {

    return (
        <Popover placement='right'>
            <PopoverTrigger>
                <Button colorScheme='cyan' style={{height: 'fit-content'}} size={'sm'}>{formatRupee(totalBet)}</Button>
            </PopoverTrigger>
            <PopoverContent>
                <PopoverArrow />
                <PopoverCloseButton />
                <PopoverHeader style={{backgroundColor: '#0BC5EA', fontSize: '23px'}}>{"Line"} Bets</PopoverHeader>
                <PopoverBody>
                    <TableContainer>
                        <Table size={'sm'}>
                            <Thead>
                                <Tr>
                                    <Th style={{fontSize: '15px'}}>Bet Pocket</Th>
                                    <Th style={{fontSize: '15px'}}>Amount</Th>
                                </Tr>
                            </Thead>
                            <Tbody >
                                {betDetails.map((bet, index) => {
                                    return (  
                                        <Tr key={index}>
                                        <Td style={{fontWeight: 'bold', paddingTop: '0px', paddingBottom: '0px'}}>{sixLineBets[bet.index]}</Td>
                                        <Td style={{paddingTop: '0px', paddingBottom: '0px'}}>{formatRupee(bet.betValue)}</Td>
                                    </Tr>
                                )}
                                )}
                            </Tbody>
                            <Tfoot>
                                <Tr>
                                    <Th style={{fontSize: '14px'}}>Total</Th>
                                    <Th style={{fontSize: '14px'}}>{formatRupee(totalBet)}</Th>
                                </Tr>
                            </Tfoot>
                        </Table>
                    </TableContainer>
                </PopoverBody>
            </PopoverContent>
        </Popover>
    )
}

export default Line
