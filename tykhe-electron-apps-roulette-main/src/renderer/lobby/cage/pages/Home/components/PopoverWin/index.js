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
import { formatRupee } from '../../../../utils/functions/formatRupee'
import ABWin from './games/ABWin'
import BaccaratWin from './games/BaccaratWin'
import RouletteWin from './games/RouletteWin'



function PopoverWin({
    rowData
}) {
    const { gameName, winDetails } = rowData

    switch (gameName) {
        case "AndarBahar":
            return <ABWin rowData={rowData} />
        case "Baccarat":
            return <BaccaratWin rowData={rowData} />
        case "Auto Roulette":
            return <RouletteWin rowData={rowData} />      
        default:
            return null;
    }
  
}

export default PopoverWin
