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

import StraightUp from './roulette/StraightUp'
import Split from './roulette/Split'
import Street from './roulette/Street'
import Corner from './roulette/Corner'
import Line from './roulette/Line'
import Column from './roulette/Column'
import Dozen from './roulette/Dozen'
import RedOrBlack from './roulette/RedOrBlack'
import EvenOrOdd from './roulette/EvenOrOdd'
import LowOrHigh from './roulette/LowOrHigh'


//37 + 1
const straightUpBets = [100, 101, 102, 103, 104, 105,
                        106, 107, 108, 109, 110, 111,
                        112, 113, 114, 115, 116, 117,
                        118, 119, 120, 121, 122, 123,
                        124, 125, 126, 127, 128, 129,
                        130, 131, 132, 133, 134, 135,
                        136, 137]
//60 + 3                        
const splitBets = [200, 201, 202, 203, 204, 205, 206, 207, 208, 209, 210, 211,
                   212, 213, 214, 215, 216, 217, 218, 219, 220, 221, 222, 223,
                   224, 225, 226, 227, 228, 229, 230, 231, 232, 233, 234, 235,
                   236, 237, 238, 239, 240, 241, 242, 243, 244, 245, 246, 247,
                   248, 249, 250, 251, 252, 253, 254, 255, 256, 257, 258, 259,
                   290, 291, 292]


//12 + 3
const streetBets = [500, 501, 502, 
                    503, 504, 505, 
                    506, 507, 508, 
                    509, 510, 511,
                    590, 591, 592,
                    300, 301]      
//23                    
const cornerBets = [400, 401, 402, 403,
                    404, 405, 406, 407, 
                    408, 409, 410, 411,
                    412, 413, 414, 415,
                    416, 417, 418, 419,
                    420, 421, 422]

//11 + 1                    
const sixLineBets = [600, 601, 602, 603, 604,
                     605, 606, 607, 608, 609,
                     610, 690]
//3
const columnBets = [700, 701, 702]
//3
const dozenBets = [800, 801, 802]
//2
const lowOrHighBets = [900, 905]
//2
const evenOrOddBets = [901, 904]
//2
const redOrBlackBets = [902, 903]

function RouletteWin({
    rowData
}) {
    const { gameName, winDetails } = rowData   
    const totalWin = winDetails.map((win) => win.WinAmount).reduce((acc, current) => acc + current , 0 )
    const winDetailsTransformed = winDetails.map((win) => {
        var winType = "win"
        switch(true) {
            case straightUpBets.includes(win.WinningIndex):
                winType = "Straight Up"
                break;
            case splitBets.includes(win.WinningIndex):
                winType = "Split"
                break;
            case streetBets.includes(win.WinningIndex):
                winType = "Street"
                break;
            case cornerBets.includes(win.WinningIndex):
                winType = "Corner"
                break;
            case sixLineBets.includes(win.WinningIndex):
                winType = "Line"
                break;
            case columnBets.includes(win.WinningIndex):
                winType = "Column"
                break;
            case dozenBets.includes(win.WinningIndex):
                winType = "Dozen"
                break;
            case redOrBlackBets.includes(win.WinningIndex):
                winType = "Red/Black"
                break;
            case evenOrOddBets.includes(win.WinningIndex):
                winType = "Even/Odd"
                break;
            case lowOrHighBets.includes(win.WinningIndex):
                winType = "1-18/19-36"
                break;

        }
        return {...win, winType: winType}
    })


    const winDetailsStraightup = winDetailsTransformed.filter((win) => win.winType == "Straight Up")
    const straightUpWinsSum = winDetailsStraightup.map((win) => win.WinAmount).reduce((acc, current) => acc + current , 0 )
    const winDetailsSplit = winDetailsTransformed.filter((win) => win.winType == "Split")
    const splitWinsSum = winDetailsSplit.map((win) => win.WinAmount).reduce((acc, current) => acc + current , 0 )
    const winDetailsStreet = winDetailsTransformed.filter((win) => win.winType == "Street")
    const streetWinsSum = winDetailsStreet.map((win) => win.WinAmount).reduce((acc, current) => acc + current , 0 )
    const winDetailsCorner = winDetailsTransformed.filter((win) => win.winType == "Corner")
    const cornerWinsSum = winDetailsCorner.map((win) => win.WinAmount).reduce((acc, current) => acc + current , 0 )
    const winDetailsLine = winDetailsTransformed.filter((win) => win.winType == "Line")
    const lineWinsSum = winDetailsLine.map((win) => win.WinAmount).reduce((acc, current) => acc + current , 0 )
    const winDetailsColumn = winDetailsTransformed.filter((win) => win.winType == "Column")
    const columnWinsSum = winDetailsColumn.map((win) => win.WinAmount).reduce((acc, current) => acc + current , 0 )
    const winDetailsDozen = winDetailsTransformed.filter((win) => win.winType == "Dozen")
    const dozenWinsSum = winDetailsDozen.map((win) => win.WinAmount).reduce((acc, current) => acc + current , 0 )
    const winDetailsRedOrBlack = winDetailsTransformed.filter((win) => win.winType == "Red/Black")
    const redOrBlackWinsSum = winDetailsRedOrBlack.map((win) => win.WinAmount).reduce((acc, current) => acc + current , 0 )
    const winDetailsEvenOrOdd = winDetailsTransformed.filter((win) => win.winType == "Even/Odd")
    const evenOrOddWinsSum = winDetailsEvenOrOdd.map((win) => win.WinAmount).reduce((acc, current) => acc + current , 0 )
    const winDetailsLowOrHigh = winDetailsTransformed.filter((win) => win.winType == "1-18/19-36")
    const lowOrHighWinsSum = winDetailsLowOrHigh.map((win) => win.WinAmount).reduce((acc, current) => acc + current , 0 )


    return (
        <Popover placement='right'>
            <PopoverTrigger>
                <Button colorScheme='cyan' style={{height: 'fit-content'}} size={'sm'}>{formatRupee(totalWin)}</Button>
            </PopoverTrigger>
            <PopoverContent>
                <PopoverArrow />
                <PopoverCloseButton />
                <PopoverHeader style={{backgroundColor: '#0BC5EA', fontSize: '23px'}}>{gameName} Wins</PopoverHeader>
                <PopoverBody>
                    <TableContainer>
                        <Table size={'sm'}>
                            <Thead>
                                <Tr>
                                    <Th style={{fontSize: '15px'}}>Win Name</Th>
                                    <Th style={{fontSize: '15px'}}>Amount</Th>
                                </Tr>
                            </Thead>
                            <Tbody >
                                {straightUpWinsSum != 0 && <Tr>
                                    <Td style={{fontWeight: 'bold',  paddingTop: '0px', paddingBottom: '0px'}}>{"Straight Up"}</Td>
                                    <Td style={{ paddingTop: '0px', paddingBottom: '0px'}}><StraightUp winDetails={winDetailsStraightup} totalWin={straightUpWinsSum} /></Td>
                                </Tr>
                                }
                                {splitWinsSum != 0 && <Tr>
                                    <Td style={{fontWeight: 'bold',  paddingTop: '0px', paddingBottom: '0px'}}>{"Split"}</Td>
                                    <Td style={{ paddingTop: '0px', paddingBottom: '0px'}}><Split  winDetails={winDetailsSplit} totalWin={splitWinsSum} /></Td>
                                </Tr>
                                }
                                {streetWinsSum != 0 && <Tr>
                                    <Td style={{fontWeight: 'bold',  paddingTop: '0px', paddingBottom: '0px'}}>{"Street"}</Td>
                                    <Td style={{ paddingTop: '0px', paddingBottom: '0px'}}><Street  winDetails={winDetailsStreet} totalWin={streetWinsSum} /></Td>
                                </Tr>
                                }
                                {cornerWinsSum != 0 && <Tr>
                                    <Td style={{fontWeight: 'bold',  paddingTop: '0px', paddingBottom: '0px'}}>{"Corner"}</Td>
                                    <Td style={{ paddingTop: '0px', paddingBottom: '0px'}}><Corner  winDetails={winDetailsCorner} totalWin={cornerWinsSum} /></Td>
                                </Tr>
                                }
                                {lineWinsSum != 0 && <Tr>
                                    <Td style={{fontWeight: 'bold',  paddingTop: '0px', paddingBottom: '0px'}}>{"Line"}</Td>
                                    <Td style={{ paddingTop: '0px', paddingBottom: '0px'}}><Line  winDetails={winDetailsLine} totalWin={lineWinsSum} /></Td>
                                </Tr>
                                }
                                {columnWinsSum != 0 && <Tr>
                                    <Td style={{fontWeight: 'bold',  paddingTop: '0px', paddingBottom: '0px'}}>{"Column"}</Td>
                                    <Td style={{ paddingTop: '0px', paddingBottom: '0px'}}><Column  winDetails={winDetailsColumn} totalWin={columnWinsSum} /></Td>
                                </Tr>
                                }
                                {dozenWinsSum != 0 && <Tr>
                                    <Td style={{fontWeight: 'bold',  paddingTop: '0px', paddingBottom: '0px'}}>{"Dozen"}</Td>
                                    <Td style={{ paddingTop: '0px', paddingBottom: '0px'}}><Dozen  winDetails={winDetailsDozen} totalWin={dozenWinsSum} /></Td>
                                </Tr>
                                }
                                {redOrBlackWinsSum != 0 && <Tr>
                                    <Td style={{fontWeight: 'bold',  paddingTop: '0px', paddingBottom: '0px'}}>{"Red/Black"}</Td>
                                    <Td style={{ paddingTop: '0px', paddingBottom: '0px'}}><RedOrBlack  winDetails={winDetailsRedOrBlack} totalWin={redOrBlackWinsSum} /></Td>
                                </Tr>
                                }
                                {evenOrOddWinsSum != 0 && <Tr>
                                    <Td style={{fontWeight: 'bold',  paddingTop: '0px', paddingBottom: '0px'}}>{"Even/Odd"}</Td>
                                    <Td style={{ paddingTop: '0px', paddingBottom: '0px'}}><EvenOrOdd  winDetails={winDetailsEvenOrOdd} totalWin={evenOrOddWinsSum} /></Td>
                                </Tr>
                                }
                                {lowOrHighWinsSum != 0 && <Tr>
                                    <Td style={{fontWeight: 'bold',  paddingTop: '0px', paddingBottom: '0px'}}>{"1-18/19-36"}</Td>
                                    <Td style={{ paddingTop: '0px', paddingBottom: '0px'}}><LowOrHigh  winDetails={winDetailsLowOrHigh} totalWin={lowOrHighWinsSum} /></Td>
                                </Tr>
                                }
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

export default RouletteWin
