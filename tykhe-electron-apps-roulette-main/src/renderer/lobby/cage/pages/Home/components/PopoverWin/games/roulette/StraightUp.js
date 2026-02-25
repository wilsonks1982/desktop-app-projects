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


//37 + 1
const straightUpBets = {100 : 0, 101: 1, 102: 2, 103: 3, 104: 4, 105: 5,
                        106: 6, 107: 7, 108: 8, 109: 9, 110: 10, 111: 11,
                        112: 12, 113: 13, 114: 14, 115: 15, 116: 16, 117: 17,
                        118: 18, 119: 19, 120: 20, 121: 21, 122: 22, 123: 23,
                        124: 24, 125: 25, 126: 26, 127: 27, 128: 28, 129: 29,
                        130: 30, 131: 31, 132: 32, 133: 33, 134: 34, 135: 35,
                        136: 36, 137: 37}

function StraightUp({
    winDetails,
    totalWin
}) {

    return (
        <Popover placement='right'>
            <PopoverTrigger>
                <Button colorScheme='cyan' style={{height: 'fit-content'}} size={'sm'}>{formatRupee(totalWin)}</Button>
            </PopoverTrigger>
            <PopoverContent>
                <PopoverArrow />
                <PopoverCloseButton />
                <PopoverHeader style={{backgroundColor: '#0BC5EA', fontSize: '23px'}}>{"StraightUp"} Wins</PopoverHeader>
                <PopoverBody style={{fontSize: '15px', paddingTop: '0px', paddingBottom: '0px'}}>
                    <TableContainer style={{overflowY: 'auto', maxHeight: '500px'}}>
                        <Table size={'sm'}>
                            <Thead>
                                <Tr>
                                    <Th style={{fontSize: '15px'}}>Win Pocket</Th>
                                    <Th style={{fontSize: '15px'}}>Amount</Th>
                                </Tr>
                            </Thead>
                            <Tbody >
                                {winDetails.map((win, index) => {
                                    return (  
                                    <Tr key={index}>
                                        <Td style={{fontWeight: 'bold', paddingTop: '0px', paddingBottom: '0px'}}>{straightUpBets[win.WinningIndex]}</Td>
                                        <Td style={{paddingTop: '0px', paddingBottom: '0px'}}>{formatRupee(win.WinAmount)}</Td>
                                    </Tr>
                                )}
                                )}
                            </Tbody>
                            <Tfoot>
                                <Tr>
                                    <Th style={{fontSize: '14px'}}>Total</Th>
                                    <Th style={{fontSize: '14px'}}>{formatRupee(totalWin)}</Th>
                                </Tr>
                            </Tfoot>
                        </Table>
                    </TableContainer>
                </PopoverBody>
            </PopoverContent>
        </Popover>
    )
}

export default StraightUp
