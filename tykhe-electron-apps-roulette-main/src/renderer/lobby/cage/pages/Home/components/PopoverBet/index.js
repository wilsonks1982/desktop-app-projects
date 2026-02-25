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
import ABBet from './games/ABBet'
import BaccaratBet from './games/BaccaratBet'
import RouletteBet from './games/RouletteBet'




function PopoverBet({
    rowData
}) {
    const { gameName, betDetails } = rowData


    switch (gameName) {
        case "AndarBahar":
            return <ABBet rowData={rowData} />
        case "Baccarat":
            return <BaccaratBet rowData={rowData} />    
        case "Auto Roulette":
            return <RouletteBet rowData={rowData} />    
        default:
            return null;
    }

}

export default PopoverBet
