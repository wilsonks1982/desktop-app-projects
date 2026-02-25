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
    Box,
    VStack,
    HStack,
} from '@chakra-ui/react'
import { TotalBet } from '../../style'
import { Cell, Header } from './style'

function PopoverSeatBets(props) {
    const { uid, betList } = props
    return (
        <Popover
            placement='right-start'
        >
            <PopoverTrigger>
                <Box className={TotalBet}>
                    {betList.map((bet) => bet.betValue).reduce((partialSum, a) => partialSum + a, 0)}
                </Box>
            </PopoverTrigger>
            <PopoverContent minW={'500px'}>
                <PopoverArrow />
                <PopoverCloseButton />
                <PopoverHeader>{`SEAT ${uid} ACTIONS`}</PopoverHeader>
                <PopoverBody >
                    <VStack spacing={'0'} align={'stretch'}>
                        <HStack spacing={'0'} align={'stretch'}>
                            <Box className={Header} w={'25%'}>Index</Box>
                            <Box className={Header} w={'25%'}>Group</Box>
                            <Box className={Header} w={'25%'}>Type</Box>
                            <Box className={Header} w={'25%'}>Value</Box>
                        </HStack>
                        {betList.map((bet, index) => 
                            <HStack spacing={'0'} key={index}>
                                <Box className={Cell} w={'25%'}>{bet.index}</Box>
                                <Box className={Cell} w={'25%'}>{bet.group}</Box>
                                <Box className={Cell} w={'25%'}>{bet.betType}</Box>
                                <Box className={Cell} w={'25%'}>{bet.betValue}</Box>
                            </HStack>
                        )}
                    </VStack>
                </PopoverBody>
            </PopoverContent>
        </Popover>
    )
}

export default PopoverSeatBets
