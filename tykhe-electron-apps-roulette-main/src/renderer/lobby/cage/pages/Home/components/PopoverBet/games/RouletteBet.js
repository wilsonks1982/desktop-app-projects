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

/*
Sample Below
    [{"index":101,"betValue":200,"group":"1","betType":"bet"},{"index":202,"betValue":200,"group":"1","betType":"bet"},{"index":209,"betValue":200,"group":"1","betType":"bet"},{"index":211,"betValue":200,"group":"1","betType":"bet"},{"index":219,"betValue":200,"group":"1","betType":"bet"},{"index":226,"betValue":200,"group":"1","betType":"bet"},{"index":229,"betValue":200,"group":"1","betType":"bet"},{"index":230,"betValue":200,"group":"1","betType":"bet"},{"index":239,"betValue":200,"group":"1","betType":"bet"},{"index":253,"betValue":200,"group":"1","betType":"bet"},{"index":259,"betValue":200,"group":"1","betType":"bet"},{"index":802,"betValue":-200,"group":"1","betType":"bet"}]
*/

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

function RouletteBet({
    rowData
}) {
    const { gameName, betDetails } = rowData   
    const totalBet = betDetails.map((bet) => bet.betValue).reduce((acc, current) => acc + current , 0 )
    const betDetailsTransformed = betDetails.map((bet) => {
        var betType = "bet"
        switch(true) {
            case straightUpBets.includes(bet.index):
                betType = "Straight Up"
                break;
            case splitBets.includes(bet.index):
                betType = "Split"
                break;
            case streetBets.includes(bet.index):
                betType = "Street"
                break;
            case cornerBets.includes(bet.index):
                betType = "Corner"
                break;
            case sixLineBets.includes(bet.index):
                betType = "Line"
                break;
            case columnBets.includes(bet.index):
                betType = "Column"
                break;
            case dozenBets.includes(bet.index):
                betType = "Dozen"
                break;
            case redOrBlackBets.includes(bet.index):
                betType = "Red/Black"
                break;
            case evenOrOddBets.includes(bet.index):
                betType = "Even/Odd"
                break;
            case lowOrHighBets.includes(bet.index):
                betType = "1-18/19-36"
                break;

        }
        return {...bet, betType: betType}
    })


    const betDetailsStraightup = betDetailsTransformed.filter((bet) => bet.betType == "Straight Up")
    const straightUpBetsSum = betDetailsStraightup.map((bet) => bet.betValue).reduce((acc, current) => acc + current , 0 )
    const betDetailsSplit = betDetailsTransformed.filter((bet) => bet.betType == "Split")
    const splitBetsSum = betDetailsSplit.map((bet) => bet.betValue).reduce((acc, current) => acc + current , 0 )
    const betDetailsStreet = betDetailsTransformed.filter((bet) => bet.betType == "Street")
    const streetBetsSum = betDetailsStreet.map((bet) => bet.betValue).reduce((acc, current) => acc + current , 0 )
    const betDetailsCorner = betDetailsTransformed.filter((bet) => bet.betType == "Corner")
    const cornerBetsSum = betDetailsCorner.map((bet) => bet.betValue).reduce((acc, current) => acc + current , 0 )
    const betDetailsLine = betDetailsTransformed.filter((bet) => bet.betType == "Line")
    const lineBetsSum = betDetailsLine.map((bet) => bet.betValue).reduce((acc, current) => acc + current , 0 )
    const betDetailsColumn = betDetailsTransformed.filter((bet) => bet.betType == "Column")
    const columnBetsSum = betDetailsColumn.map((bet) => bet.betValue).reduce((acc, current) => acc + current , 0 )
    const betDetailsDozen = betDetailsTransformed.filter((bet) => bet.betType == "Dozen")
    const dozenBetsSum = betDetailsDozen.map((bet) => bet.betValue).reduce((acc, current) => acc + current , 0 )
    const betDetailsRedOrBlack = betDetailsTransformed.filter((bet) => bet.betType == "Red/Black")
    const redOrBlackBetsSum = betDetailsRedOrBlack.map((bet) => bet.betValue).reduce((acc, current) => acc + current , 0 )
    const betDetailsEvenOrOdd = betDetailsTransformed.filter((bet) => bet.betType == "Even/Odd")
    const evenOrOddBetsSum = betDetailsEvenOrOdd.map((bet) => bet.betValue).reduce((acc, current) => acc + current , 0 )
    const betDetailsLowOrHigh = betDetailsTransformed.filter((bet) => bet.betType == "1-18/19-36")
    const lowOrHighBetsSum = betDetailsLowOrHigh.map((bet) => bet.betValue).reduce((acc, current) => acc + current , 0 )


    return (
        <Popover placement='right'>
            <PopoverTrigger>
                <Button colorScheme='cyan' style={{height: 'fit-content'}} size={'sm'}>{formatRupee(totalBet)}</Button>
            </PopoverTrigger>
            <PopoverContent>
                <PopoverArrow />
                <PopoverCloseButton />
                <PopoverHeader style={{backgroundColor: '#0BC5EA', fontSize: '23px'}}>{gameName} Bet</PopoverHeader>
                <PopoverBody>
                    <TableContainer>
                        <Table size={'sm'}>
                            <Thead>
                                <Tr>
                                    <Th style={{fontSize: '15px'}}>Bet Name</Th>
                                    <Th style={{fontSize: '15px'}}>Amount</Th>
                                </Tr>
                            </Thead>
                            <Tbody >
                                {straightUpBetsSum != 0 && <Tr>
                                    <Td style={{fontWeight: 'bold',  paddingTop: '0px', paddingBottom: '0px'}}>{"Straight Up"}</Td>
                                    <Td style={{ paddingTop: '0px', paddingBottom: '0px'}}><StraightUp betDetails={betDetailsStraightup} totalBet={straightUpBetsSum} /></Td>
                                </Tr>
                                }
                                {splitBetsSum != 0 && <Tr>
                                    <Td style={{fontWeight: 'bold',  paddingTop: '0px', paddingBottom: '0px'}}>{"Split"}</Td>
                                    <Td style={{ paddingTop: '0px', paddingBottom: '0px'}}><Split  betDetails={betDetailsSplit} totalBet={splitBetsSum} /></Td>
                                </Tr>
                                }
                                {streetBetsSum != 0 && <Tr>
                                    <Td style={{fontWeight: 'bold',  paddingTop: '0px', paddingBottom: '0px'}}>{"Street"}</Td>
                                    <Td style={{ paddingTop: '0px', paddingBottom: '0px'}}><Street  betDetails={betDetailsStreet} totalBet={streetBetsSum} /></Td>
                                </Tr>
                                }
                                {cornerBetsSum != 0 && <Tr>
                                    <Td style={{fontWeight: 'bold',  paddingTop: '0px', paddingBottom: '0px'}}>{"Corner"}</Td>
                                    <Td style={{ paddingTop: '0px', paddingBottom: '0px'}}><Corner  betDetails={betDetailsCorner} totalBet={cornerBetsSum} /></Td>
                                </Tr>
                                }
                                {lineBetsSum != 0 && <Tr>
                                    <Td style={{fontWeight: 'bold',  paddingTop: '0px', paddingBottom: '0px'}}>{"Line"}</Td>
                                    <Td style={{ paddingTop: '0px', paddingBottom: '0px'}}><Line  betDetails={betDetailsLine} totalBet={lineBetsSum} /></Td>
                                </Tr>
                                }
                                {columnBetsSum != 0 && <Tr>
                                    <Td style={{fontWeight: 'bold',  paddingTop: '0px', paddingBottom: '0px'}}>{"Column"}</Td>
                                    <Td style={{ paddingTop: '0px', paddingBottom: '0px'}}><Column  betDetails={betDetailsColumn} totalBet={columnBetsSum} /></Td>
                                </Tr>
                                }
                                {dozenBetsSum != 0 && <Tr>
                                    <Td style={{fontWeight: 'bold',  paddingTop: '0px', paddingBottom: '0px'}}>{"Dozen"}</Td>
                                    <Td style={{ paddingTop: '0px', paddingBottom: '0px'}}><Dozen  betDetails={betDetailsDozen} totalBet={dozenBetsSum} /></Td>
                                </Tr>
                                }
                                {redOrBlackBetsSum != 0 && <Tr>
                                    <Td style={{fontWeight: 'bold',  paddingTop: '0px', paddingBottom: '0px'}}>{"Red/Black"}</Td>
                                    <Td style={{ paddingTop: '0px', paddingBottom: '0px'}}><RedOrBlack  betDetails={betDetailsRedOrBlack} totalBet={redOrBlackBetsSum} /></Td>
                                </Tr>
                                }
                                {evenOrOddBetsSum != 0 && <Tr>
                                    <Td style={{fontWeight: 'bold',  paddingTop: '0px', paddingBottom: '0px'}}>{"Even/Odd"}</Td>
                                    <Td style={{ paddingTop: '0px', paddingBottom: '0px'}}><EvenOrOdd  betDetails={betDetailsEvenOrOdd} totalBet={evenOrOddBetsSum} /></Td>
                                </Tr>
                                }
                                {lowOrHighBetsSum != 0 && <Tr>
                                    <Td style={{fontWeight: 'bold',  paddingTop: '0px', paddingBottom: '0px'}}>{"1-18/19-36"}</Td>
                                    <Td style={{ paddingTop: '0px', paddingBottom: '0px'}}><LowOrHigh  betDetails={betDetailsLowOrHigh} totalBet={lowOrHighBetsSum} /></Td>
                                </Tr>
                                }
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

export default RouletteBet
