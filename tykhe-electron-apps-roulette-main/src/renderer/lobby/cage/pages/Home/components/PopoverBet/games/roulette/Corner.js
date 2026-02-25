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

//23                    
const cornerBets = {400: "[2,3,5,6]", 401: "[5,6,8,9]", 402: "[8,9,11,12]", 403: "[11,12,14,15]",
                    404: "[14,15,17,18]", 405: "[17,18,20,21]", 406: "[20,21,23,24]", 407: "[23,24,26,27]", 
                    408: "[26,27,29,30]", 409: "[29,30,32,33]", 410: "[32,33,35,36]", 411: "[1,2,4,5]",
                    412: "[4,5,7,8]", 413: "[7,8,10,11]", 414: "[10,11,13,14]", 415: "[13,14,16,17]",
                    416: "[16,17,19,20]", 417: "[19,20,22,23]", 418: "[22,23,25,26]", 419: "[25,26,28,29]",
                    420: "[28,29,31,32]", 421: "[31,32,34,35]", 422: "[0,1,2,3]"}

function Corner({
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
                <PopoverHeader style={{backgroundColor: '#0BC5EA', fontSize: '23px'}}>{"Corner"} Bets</PopoverHeader>
                <PopoverBody>
                    <TableContainer style={{overflowY: 'auto', maxHeight: '500px'}}>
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
                                        <Td style={{fontWeight: 'bold', paddingTop: '0px', paddingBottom: '0px'}}>{cornerBets[bet.index]}</Td>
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

export default Corner
