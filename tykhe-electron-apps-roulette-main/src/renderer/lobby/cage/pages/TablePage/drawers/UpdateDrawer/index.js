import React, { useState } from "react"
import { ArrowBackIcon, ArrowForwardIcon, DeleteIcon, ExternalLinkIcon, LockIcon, } from "@chakra-ui/icons"
import {
    Tabs, TabList, TabPanels, Tab, TabPanel,
    Box,
    Button,
    Drawer,
    DrawerBody,
    DrawerCloseButton,
    DrawerContent,
    DrawerFooter,
    DrawerHeader,
    DrawerOverlay,
    FormLabel,
    Input,
    InputGroup,
    InputLeftAddon,
    InputRightAddon,
    Select,
    Stack,
    Textarea,
    useColorModeValue,
    useRadioGroup,
    HStack,
    useCheckboxGroup,
    Text,
    Flex,
    Spacer,
    Center,
    Divider,
    Image,
    VStack,
    useToast
} from "@chakra-ui/react"

import {
    NumberInput,
    NumberInputField,
    NumberInputStepper,
    NumberIncrementStepper,
    NumberDecrementStepper,
} from '@chakra-ui/react'


import { Grid, GridItem, SimpleGrid } from '@chakra-ui/react'

import { GAME_RESULT, NATURAL_WIN, PLACE_YOUR_BETS } from "../../../../constants"
import { BANKER_PAIR, PLAYER_PAIR } from "../../../../constants/betTypes/baccarat"
import { Card } from "../../../../primitives"

import { CustomCheckbox } from "./CustomCheckbox"
import { RadioCard } from "./RadioCard"
import { RadioRankCard } from "./RadioRankCard"
import { RadioSuitCard } from "./RadioSuitCard"

import {
    getCardNameFormat,
    getCardColor,
    handleOnClickRemovePrevGame,
    handleOnClickRemoveAllResults,
    handleOnClickSendCard,
    handleOnClickSendResult,
    handleOnClickDemo,
} from './utils'
import { useDispatch, useSelector } from "react-redux"
import { adminDrawerUpdateClose } from "../../../../store/slices/admin/adminSlice"




export function UpdateDrawer() {

    const dispatch = useDispatch()
    const toast = useToast()
    const { drawers: { manualUpdate: isOpen = false } } = useSelector((state) => state.admin)
    const { roundId, roundStatus } = useSelector((state) => state.round)
    const [tabIndex, setTabIndex] = useState(1)
    const [cardCountValue, setCardCountValue] = useState(1)
    const [winner, setWinnerValue] = React.useState('Bahar')
    const colors = useColorModeValue(
        ['red.50', 'blue.50', 'yellow.50'],
        ['red.900', 'blue.900', 'yellow.900'],
    )

    const bg = colors[tabIndex]

    /* Colored Boxes as Winner radio buttons */
    const winnerOptions = ['Andar', 'Bahar']


    const { getRootProps: getWinnerRootProps, getRadioProps: getWinnerRadioProps } = useRadioGroup({
        name: 'winner',
        defaultValue: 'Bahar',
        onChange: setWinnerValue,
    })
    const { group: winnerGroup } = getWinnerRootProps()

    /* Colored Boxes as Card Suit radio buttons */
    const suitOptions = ['Clubs', 'Diamonds', 'Hearts', 'Spades']
    const [suit, setSuitValue] = React.useState('Diamonds')

    const { getRootProps: getSuitRootProps, getRadioProps: getSuitRadioProps } = useRadioGroup({
        name: 'suit',
        defaultValue: 'Diamonds',
        onChange: setSuitValue,
    })
    const { group: suitGroup } = getSuitRootProps()

    /* Colored Boxes as Card Rank radio buttons */
    const rankOptions = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A']
    const [rank, setRankValue] = React.useState('A')

    const { getRootProps: getRankRootProps, getRadioProps: getRankRadioProps } = useRadioGroup({
        name: 'rank',
        defaultValue: 'A',
        onChange: setRankValue,
    })
    const { group: rankGroup } = getRankRootProps()


    /* Custom Checkbox for Side Bets */
    const { value, getCheckboxProps } = useCheckboxGroup({
        defaultValue: [],
    })


    return (
        <Drawer
            size='md'
            isOpen={isOpen}
            placement='top'
            onClose={() => dispatch(adminDrawerUpdateClose())}
        >
            <DrawerOverlay />
            <DrawerContent>
                <DrawerCloseButton />
                <DrawerHeader fontSize='4xl' bg={bg}>
                    Manual Updates
                </DrawerHeader>

                <DrawerBody  >
                    <Tabs
                        isFitted={false}
                        align='end'
                        size='md'
                        index={tabIndex}
                        variant='enclosed-colored'
                        onChange={(index) => setTabIndex(index)}
                    >
                        <TabList>
                            <Tab fontSize='x-large'>Result Entry</Tab>
                            <Tab fontSize='x-large'>Card Entry</Tab>
                            <Tab fontSize='x-large'>Developer</Tab>
                        </TabList>
                        <TabPanels>
                            <TabPanel height={"500px"}>
                                <Grid templateColumns='repeat(24, 1fr)' gap={2} pb={4}>
                                    {/* <GridItem colSpan={5}>
                                        <Flex align='left' justify='left'>
                                            <Stack direction='column' spacing={10} >
                                                <Button
                                                    leftIcon={<ArrowBackIcon />}
                                                    colorScheme='orange'
                                                    variant='outline'
                                                    onClick={(e) => handleOnClickRemovePrevGame(e, { dispatch, toast })}
                                                >
                                                    Remove Last Result
                                                </Button>
                                                <Button
                                                    leftIcon={<DeleteIcon />}
                                                    colorScheme='red'
                                                    variant='outline'
                                                    onClick={(e) => handleOnClickRemoveAllResults(e, { dispatch, toast })}
                                                >
                                                    Clear All Results
                                                </Button>
                                            </Stack>
                                        </Flex>
                                    </GridItem> */}
                                    <GridItem>
                                        <Divider orientation='vertical' />
                                    </GridItem>

                                    <GridItem colSpan={7}>
                                        <VStack gap='40px'>
                                            <HStack gap='20px' {...winnerGroup}>
                                                {winnerOptions.map((value) => {
                                                    const radio = getWinnerRadioProps({ value })
                                                    return (
                                                        <RadioCard key={value} {...radio}>
                                                            {value}
                                                        </RadioCard>
                                                    )
                                                })}
                                            </HStack>
                                            <Button
                                                rightIcon={<ExternalLinkIcon />}
                                                size='lg'
                                                fontSize='2xl'
                                                width='400px'
                                                height='80px'
                                                colorScheme={winner == 'Andar' ? 'red' : winner == 'Bahar' ? 'blue' : 'green'}
                                                variant='solid'
                                                borderRadius='3xl'
                                                onClick={(e) => handleOnClickSendResult(e, {
                                                    dispatch,
                                                    toast,
                                                    winner,
                                                    roundId,
                                                    cardCountValue
                                                })}
                                            >
                                                Send - {winner} Win
                                            </Button>
                                        </VStack>
                                    </GridItem>
                                    <GridItem colSpan={4}>
                                        <Box>
                                            <FormLabel htmlFor='CardCountValue'>Card Count- {cardCountValue}</FormLabel>
                                            <NumberInput
                                                id="CardCountValue"
                                                name="CardCountValue"
                                                maxW='200px'
                                                mr='2rem'
                                                mt='22px'
                                                value={cardCountValue}
                                                onChange={setCardCountValue}
                                                size='md'
                                            >
                                                <NumberInputField height={14} fontSize='lg' />
                                                <NumberInputStepper>
                                                    <NumberIncrementStepper />
                                                    <NumberDecrementStepper />
                                                </NumberInputStepper>
                                            </NumberInput>
                                        </Box>
                                    </GridItem>

                                </Grid>

                            </TabPanel>
                            <TabPanel height={"500px"}>

                                <Grid templateColumns='repeat(10, 1fr)' gap={2} pb={4}>
                                    <GridItem colSpan={2}>
                                        <VStack>
                                            <Text  fontSize='40px'  pb={4}  >Suit - {suit}</Text>
                                            <SimpleGrid gap='15px' {...suitGroup}>
                                                {suitOptions.map((value) => {
                                                    const radio = getSuitRadioProps({ value })
                                                    return (
                                                        <RadioSuitCard key={value} {...radio}>
                                                            {value}
                                                        </RadioSuitCard>
                                                    )
                                                })}
                                            </SimpleGrid>
                                        </VStack>
                                    </GridItem>
                                    <GridItem colSpan={3}>
                                        <VStack>
                                            <Text fontSize='40px' pb={4} >Rank - {rank}</Text>
                                            <SimpleGrid columns={4} spacingX='15px' spacingY='15px' {...rankGroup}>
                                                {rankOptions.map((value) => {
                                                    const radio = getRankRadioProps({ value })
                                                    return (
                                                        <RadioRankCard key={value} suit={suit} {...radio}>
                                                            {value}
                                                        </RadioRankCard>
                                                    )
                                                })}
                                            </SimpleGrid>
                                        </VStack>
                                    </GridItem>
                                    <GridItem colSpan={2}>
                                        <VStack align='center' justify='end' spacing={20} marginTop='20%'>
                                            <Card
                                                name={getCardNameFormat(suit, rank)}
                                                width={120}
                                                height={170}
                                                onClick={(e) => handleOnClickSendCard(e, { dispatch, toast, suit, rank })}
                                            />
                                            <Button
                                                rightIcon={<ExternalLinkIcon />}
                                                size='lg'
                                                colorScheme={getCardColor(suit)}
                                                variant='solid'
                                                height='16'
                                                borderRadius='3xl'
                                                fontSize='24px'
                                                onClick={(e) => handleOnClickSendCard(e, { dispatch, toast, suit, rank })}
                                            >
                                                Send Card - {rank} of {suit}
                                            </Button>
                                        </VStack>
                                    </GridItem>
                                    <GridItem colSpan={3}></GridItem>            

                                </Grid>



                            </TabPanel>
                            <TabPanel height={"500px"}>
                                <Grid templateColumns='repeat(12, 1fr)'>
                                    <GridItem colSpan={2}>

                                    </GridItem>
                                </Grid>
                            </TabPanel>
                        </TabPanels>
                    </Tabs>

                </DrawerBody>

            </DrawerContent>
        </Drawer>
    )
}