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
import { formatRupee } from '../../../../utils/functions/formatRupee'
import { Card } from '../../../../primitives'
import ABGameResult from './games/ABGameResult'
import BaccaratGameResult from './games/BaccaratGameResult'
import RouletteGameResult from './games/RouletteGameResult'

function PopoverGameResult({
    rowData
}) {
    const { gameName, gameResult } = rowData


    switch (gameName) {
        case "AndarBahar":
            return <ABGameResult rowData={rowData} />
        case "Baccarat":
            return <BaccaratGameResult rowData={rowData} />
        case "Auto Roulette":
            return <RouletteGameResult rowData={rowData} />
        default:
            return null
    }
}

export default PopoverGameResult
