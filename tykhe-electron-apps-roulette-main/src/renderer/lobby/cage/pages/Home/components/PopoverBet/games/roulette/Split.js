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

//60 + 3                        
const splitBets = {200: "[0,3]", 201: "[3,6]", 202: "[6,9]", 203: "[9,12]", 
                   204: "[12,15]", 205: "[15,18]", 206: "[18,21]", 207: "[21,24]", 
                   208: "[24,27]", 209: "[27,30]", 210: "[30,33]", 211: "[33,36]",
                   212: "[2,3]", 213: "[5,6]", 214: "[8,9]", 215: "[11,12]", 
                   216: "[14,15]", 217: "[17,18]", 218: "[20,21]", 219: "[23,24]", 
                   220: "[26,27]", 221: "[29,30]", 222: "[32,33]", 223: "[35,36]",
                   224: "[0,2]", 225: "[2,5]", 226: "[5,8]", 227: "[8,11]", 
                   228: "[11,14]", 229: "[14,17]", 230: "[17,20]", 231: "[20,23]", 
                   232: "[23,26]", 233: "[26,29]", 234: "[29,32]", 235: "[32,35]",
                   236: "[1,2]", 237: "[4,5]", 238: "[7,8]", 239: "[10,11]", 
                   240: "[13,14]", 241: "[16,17]", 242: "[19,20]", 243: "[22,23]", 
                   244: "[25,26]", 245: "[28,29]", 246: "[31,32]", 247: "[34,35]",
                   248: "[0,1]", 249: "[1,4]", 250: "[4,7]", 251: "[7,10]", 
                   252: "[10,13]", 253: "[13,16]", 254: "[16,19]", 255: "[19,22]", 
                   256: "[22,25]", 257: "[25,28]", 258: "[28,31]", 259: "[31,34]",
                   290: "[0,37]", 291: "[3,37]", 292: "[1,0]"}

function Split({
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
                <PopoverHeader style={{backgroundColor: '#0BC5EA', fontSize: '23px'}}>{"Split"} Bets</PopoverHeader>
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
                                        <Td style={{fontWeight: 'bold', paddingTop: '0px', paddingBottom: '0px'}}>{splitBets[bet.index]}</Td>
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

export default Split
