import React, { useState, useEffect } from "react"

import {
    Box,
    Button,
    Drawer,
    DrawerBody,
    DrawerCloseButton,
    DrawerContent,
    DrawerFooter,
    DrawerHeader,
    DrawerOverlay,
    Flex,
    FormControl,
    FormLabel,
    HStack,
    Input,
    InputGroup,
    InputLeftAddon,
    InputRightAddon,
    Select,
    Spacer,
    Stack,
    Textarea,
    useToast
} from "@chakra-ui/react"

import { Grid, GridItem, } from '@chakra-ui/react'

import { Formik } from "formik"

import {
    NumberInput,
    NumberInputField,
    NumberInputStepper,
    NumberIncrementStepper,
    NumberDecrementStepper,
} from '@chakra-ui/react'
import { useDispatch, useSelector } from "react-redux"
import { adminDrawerBetDetailsClose, adminTableUpdate } from "../../../../store/slices/admin/adminSlice"

export function BetDetailsDrawer(props) {
    const dispatch = useDispatch();
    const toast = useToast();
    const adminSlice = useSelector((state) => state.admin)
    const {drawers: {betDetails: isOpenBetDetails}} = useSelector((state) => state.admin)
    const [initialValues, setInitialValues] = useState({
        showInfoPaper : false,
        tableName: "",
        tableDifferential: 0,
        Min_Bet : 0,
        Max_Bet: 0,
        Min_Bet_2 : 0,
        Max_Bet_2: 0,
    })

    useEffect(() => {
        const { tableLimit: { Min_Bet = 10, Max_Bet = 2000, Min_Bet_2 = 10, Max_Bet_2 = 2000, } = {}, 
                showInfoPaper = false, 
                tableName = "", 
                tableDifferential = 25000 
            } = adminSlice
            
        setInitialValues({
            showInfoPaper,
            tableName,
            tableDifferential,
            Min_Bet,
            Max_Bet,
            Min_Bet_2,
            Max_Bet_2,
        })

    }, [adminSlice])


    const handleOnSubmit = (values, actions) => {
        dispatch(
            adminTableUpdate({
                MessageType: "CONFIG_UPDATE",
                configData: {
                    ...adminSlice,
                    tableLimit: {
                        ...adminSlice.tableLimit,
                        Min_Bet: +values.Min_Bet,
                        Max_Bet: +values.Max_Bet,
                        Min_Bet_2: +values.Min_Bet_2,
                        Max_Bet_2: +values.Max_Bet_2,
                    },
                    tableName: values.tableName,
                    tableDifferential: +values.tableDifferential,

                }
            })
        )
        toast({
            title: 'Message Sent.',
            duration: 1000,
            isClosable: true,
            position: 'top-right',
            render: () => (
              <Box color='white' p={1} bg='green.500' fontSize='sm' maxW='sm' borderWidth='1px' borderRadius='sm' >
                Config Update Sent.
              </Box>
            )
          })
        actions.setSubmitting(false)
        dispatch(adminDrawerBetDetailsClose())
    }

    const { tableLimit: { Min_Bet = 10, Max_Bet = 2000, Min_Bet_2 = 10, Max_Bet_2 = 2000, } = {}, 
            showInfoPaper = false, 
            tableName = "", 
            tableDifferential = 25000 
        } = adminSlice
        
    return (
        <Drawer
            isOpen={isOpenBetDetails}
            placement='top'
            onClose={() => dispatch(adminDrawerBetDetailsClose())}

        >
            <DrawerOverlay />
            <DrawerContent>
                <DrawerCloseButton />
                <DrawerHeader borderBottomWidth='1px'>
                    Change Bet Details
                </DrawerHeader>

                <DrawerBody>

                    <Formik
                        initialValues={initialValues}
                        onSubmit={handleOnSubmit}
                        enableReinitialze={true}
                    >
                        {props => (

                            <Grid
                                alignItems='center'
                                justifyContent='center'
                                templateColumns='repeat(12, 1fr)'
                                gap={2}
                                pb={4}
                                as='form'
                                id="betDetails"
                                onSubmit={props.handleSubmit}
                            >
                                <GridItem colSpan={3} height="100%">
                                    <FormControl as='fieldset' style={{ width: "auto", padding: "20px 5px 10px 5px", height: "100%", border: "1px solid #1f497d", color: "#1f497d" }}>
                                        <legend>Table</legend>
                                        <Box>
                                            <FormLabel htmlFor='tableName'>Name {tableName}</FormLabel>
                                            <Input
                                                name="tableName"
                                                id="tableName"
                                                onChange={props.handleChange('tableName')}
                                                value={props.values.tableName}
                                            />
                                        </Box>
                                        <Box>
                                            <FormLabel htmlFor='tableDifferential'>Table Differential - {tableDifferential}</FormLabel>
                                            <NumberInput
                                                id="tableDifferential"
                                                name="tableDifferential"
                                                maxW='200px'
                                                mr='2rem'
                                                mt='22px'
                                                value={props.values.tableDifferential}
                                                onChange={props.handleChange('tableDifferential')}
                                                size='md'
                                            >
                                                <NumberInputField height={14} fontSize='lg' />
                                                <NumberInputStepper>
                                                    <NumberIncrementStepper />
                                                    <NumberDecrementStepper />
                                                </NumberInputStepper>
                                            </NumberInput>
                                        </Box>
                                    </FormControl>
                                </GridItem>
                                <GridItem colSpan={3} height="100%">
                                    <fieldset style={{ width: "auto", padding: "20px 5px 10px 5px", height: "100%", border: "1px solid #1f497d", color: "#1f497d" }}>
                                        <legend>1st Bet</legend>
                                        <Box>
                                            <FormLabel htmlFor='Min_Bet'>Min - {Min_Bet}</FormLabel>
                                            <NumberInput
                                                id="Min_Bet"
                                                name="Min_Bet"
                                                maxW='200px'
                                                mr='2rem'
                                                mt='22px'
                                                value={props.values.Min_Bet}
                                                onChange={props.handleChange('Min_Bet')}
                                                size='md'
                                            >
                                                <NumberInputField height={14} fontSize='lg' />
                                                <NumberInputStepper>
                                                    <NumberIncrementStepper />
                                                    <NumberDecrementStepper />
                                                </NumberInputStepper>
                                            </NumberInput>
                                        </Box>
                                        <Box>
                                            <FormLabel htmlFor='Max_Bet'>Max - {Max_Bet}</FormLabel>
                                            <NumberInput
                                                id="Max_Bet"
                                                name="Max_Bet"
                                                maxW='200px'
                                                mr='2rem'
                                                mt='22px'
                                                value={props.values.Max_Bet}
                                                onChange={props.handleChange('Max_Bet')}
                                                size='md'
                                            >
                                                <NumberInputField height={14} fontSize='lg' />
                                                <NumberInputStepper>
                                                    <NumberIncrementStepper />
                                                    <NumberDecrementStepper />
                                                </NumberInputStepper>
                                            </NumberInput>
                                        </Box>
                                    </fieldset>
                                </GridItem>
                                <GridItem colSpan={3} height="100%">
                                    <fieldset style={{ width: "auto", padding: "20px 5px 10px 5px", height: "100%", border: "1px solid #1f497d", color: "#1f497d" }}>
                                        <legend>2nd Bet</legend>
                                        <Box>
                                            <FormLabel htmlFor='Min_Bet_2'>Min - {Min_Bet_2}</FormLabel>
                                            <NumberInput
                                                id="Min_Bet_2"
                                                name="Min_Bet_2"
                                                maxW='200px'
                                                mr='2rem'
                                                mt='22px'
                                                value={props.values.Min_Bet_2}
                                                onChange={props.handleChange('Min_Bet_2')}
                                                size='md'
                                            >
                                                <NumberInputField height={14} fontSize='lg' />
                                                <NumberInputStepper>
                                                    <NumberIncrementStepper />
                                                    <NumberDecrementStepper />
                                                </NumberInputStepper>
                                            </NumberInput>
                                        </Box>
                                        <Box>
                                            <FormLabel htmlFor='Max_Bet_2'>Max - {Max_Bet_2}</FormLabel>
                                            <NumberInput
                                                id="Max_Bet_2"
                                                name="Max_Bet_2"
                                                maxW='200px'
                                                mr='2rem'
                                                mt='22px'
                                                value={props.values.Max_Bet_2}
                                                onChange={props.handleChange('Max_Bet_2')}
                                                size='md'
                                            >
                                                <NumberInputField height={14} fontSize='lg' />
                                                <NumberInputStepper>
                                                    <NumberIncrementStepper />
                                                    <NumberDecrementStepper />
                                                </NumberInputStepper>
                                            </NumberInput>
                                        </Box>
                                    </fieldset>
                                </GridItem>

                            </Grid>
                        )}
                    </Formik>
                </DrawerBody>

                <DrawerFooter borderTopWidth='1px' >
                        <Button size="lg" variant='outline' mr={3} onClick={() => dispatch(adminDrawerBetDetailsClose())}>
                            Cancel
                        </Button>
                        <Spacer />
                        <Button type="submit" form="betDetails" disabled={props.isSubmitting} size="lg" colorScheme='blue'>Submit</Button>
                </DrawerFooter>
            </DrawerContent>
        </Drawer >
    )
}