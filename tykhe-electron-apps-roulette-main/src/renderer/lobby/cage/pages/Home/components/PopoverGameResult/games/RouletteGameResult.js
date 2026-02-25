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



/*
A Sample Result is below

*/

const redNumbers = [1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36]
const oddNumbers = [1, 3, 5, 7, 9, 11, 13, 15, 17, 19, 21, 23, 25, 27, 29, 31, 33, 35]
const highNumners = [19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36]
const column1Numbers = [3, 6, 9, 12, 15, 18, 21, 24, 27, 30, 33, 36]
const column2Numbers = [2, 5, 8, 11, 14, 17, 20, 23, 26, 29, 32, 35]
const column3Numbers = [1, 4, 7, 10, 13, 16, 19, 22, 25, 28, 31, 34]
const dozen1      = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]
const dozen2      = [13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24]
const dozen3      = [25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36]

function RouletteGameResult({
    rowData
}) {
    const { gameName, gameResult } = rowData
    const {
        GameResults = [],
        ...rest
    } = JSON.parse(gameResult)

    const {WinningNumber, roundId} = GameResults.at(-1) || {WinningNumber: -1, roundId: 999}
    const isZero = WinningNumber == 0
    const isRed = redNumbers.includes(WinningNumber)
    const isOdd = oddNumbers.includes(WinningNumber)
    const isHigh = highNumners.includes(WinningNumber)
    const isColumn1 = column1Numbers.includes(WinningNumber)
    const isColumn2 = column2Numbers.includes(WinningNumber)
    const isColumn3 = column3Numbers.includes(WinningNumber)
    const isDozen1 = dozen1.includes(WinningNumber)
    const isDozen2 = dozen2.includes(WinningNumber)
    const isDozen3 = dozen3.includes(WinningNumber)


    return (
        <Popover placement='right' >
            <PopoverTrigger>
            {WinningNumber == -1 ? null : isRed   
                ? <Button style={{height: 'fit-content'}} fontSize={'14'} fontWeight={'bold'} colorScheme='red' size={'sm'} height={'6'}>{WinningNumber}</Button>
                : <Button style={{height: 'fit-content'}} fontSize={'14'} fontWeight={'bold'} colorScheme='blackAlpha' size={'sm'} height={'6'}>{WinningNumber}</Button>
            }
            </PopoverTrigger>
            <PopoverContent width={'md'}>
                <PopoverArrow />
                <PopoverCloseButton />
                <PopoverHeader style={{backgroundColor: '#0BC5EA', fontSize: '23px'}}>{gameName} Result</PopoverHeader>
                <PopoverBody>
                    <TableContainer>
                        <Table size={'sm'}>
                            <Tbody>
                                <Tr>
                                    <Td style={{fontWeight: 'bold',  paddingTop: '0px', paddingBottom: '0px'}}>{"Red/Black"}</Td>
                                    <Td style={{ paddingTop: '0px', paddingBottom: '0px'}}>{isZero ? "Zero" : isRed ? "Red" : "Black"}</Td>
                                </Tr>
                                <Tr>
                                    <Td style={{fontWeight: 'bold',  paddingTop: '0px', paddingBottom: '0px'}}>{"Even/Odd"}</Td>
                                    <Td style={{ paddingTop: '0px', paddingBottom: '0px'}}>{isZero ? "Zero" : isOdd ? "Odd" : "Even"}</Td>
                                </Tr>
                                <Tr>
                                    <Td style={{fontWeight: 'bold',  paddingTop: '0px', paddingBottom: '0px'}}>{"Low/High"}</Td>
                                    <Td style={{ paddingTop: '0px', paddingBottom: '0px'}}>{isZero ? "Zero" : isHigh ? "High" : "Low"}</Td>
                                </Tr>
                                <Tr>
                                    <Td style={{fontWeight: 'bold',  paddingTop: '0px', paddingBottom: '0px'}}>{"Column"}</Td>
                                    <Td style={{ paddingTop: '0px', paddingBottom: '0px'}}>{isZero ? "Zero" : isColumn1 ? "Column 1" : isColumn2 ? "Column 2": isColumn3 ? "Column 3": ""}</Td>
                                </Tr>
                                <Tr>
                                    <Td style={{fontWeight: 'bold',  paddingTop: '0px', paddingBottom: '0px'}}>{"Dozen"}</Td>
                                    <Td style={{ paddingTop: '0px', paddingBottom: '0px'}}>{isZero ? "Zero" : isDozen1 ? "Dozen 1" : isDozen2 ? "Dozen 2": isDozen3 ? "Dozen 3": ""}</Td>
                                </Tr>
                            </Tbody>
                        </Table>
                    </TableContainer>
                </PopoverBody>
            </PopoverContent>
        </Popover>
    )
}

export default RouletteGameResult
