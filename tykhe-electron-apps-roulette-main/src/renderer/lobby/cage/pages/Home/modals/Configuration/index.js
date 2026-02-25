import React, { useState, useEffect } from "react"
import { useDispatch, useSelector } from 'react-redux'

import { Field, Form, Formik } from 'formik';

import {
    Modal,
    ModalOverlay,
    ModalContent,
    ModalHeader,
    ModalFooter,
    ModalBody,
    ModalCloseButton,
    Button,
    Flex,
    Spacer,
    NumberInput,
    NumberInputField,
    NumberInputStepper,
    NumberIncrementStepper,
    NumberDecrementStepper,
    VStack,
    Text,
    Switch,
    useToast,
    HStack
} from '@chakra-ui/react'

import {
    FormControl,
    FormLabel,
    FormErrorMessage,
    FormHelperText,
} from '@chakra-ui/react'

import { Grid, GridItem } from '@chakra-ui/react'

import { configurationOff } from '../../../../store/slices/admin/cageSlice'
import { handleOnClickAutoPlayToggle } from '../../utils';

import PatternImg from '../../../../assets/images/background-pattern.webp'


/*
Modal:A modal is a dialog that focuses the user's attension exclussively on an 
information via a window that overlaid on primary content.
*/
function Configuration() {
    const toast = useToast()
    const dispatch = useDispatch()
    const [initialValues, setInitialValues] = useState({
        pybTimer: 10,
        drawTimer: 2,
        resultTimer: 5
    })
    const { modals: { configuration: isOpenConfiguration } } = useSelector((state) => state.cage)
    const tables = useSelector((state) => state.tables)
    const onClose = () => {
        dispatch(configurationOff())
    }

    return (
        <Modal onClose={onClose} size={'full'} isOpen={isOpenConfiguration}>
            <ModalOverlay />
            <ModalContent  id='config-content' style={{overflow: 'none', backgroundImage: `url(${PatternImg})`}}>
                <ModalCloseButton />
                <ModalBody style={{ 
                    // scale: `${window.scaleRatio}`
                    scale: `.9` 
                    }}>
                    <Text fontSize={'2xl'}>Table Settings</Text>
                    <VStack>
                        {tables.map((table) =>
                            <Formik
                                key={table.tableId}
                                initialValues={{
                                    pybTimer: table.pybTimer | 10,
                                    drawTimer: table.drawTimer | 2,
                                    resultTimer: table.resultTimer | 5
                                }}
                                onSubmit={(values, actions) => {
                                    setTimeout(() => {
                                        alert(JSON.stringify(values, null, 2))
                                        actions.setSubmitting(false)
                                    }, 1000)
                                }}
                                enableReinitialze={true}
                            >
                                {(props) => (
                                    <Form>
                                            <Grid
                                                h='170px'
                                                templateRows='repeat(3, 1fr)'
                                                templateColumns='repeat(8, 1fr)'
                                                gap={4}
                                                background={'white'}
                                                border={'1px solid bisque'}
                                                padding={'5px'}
                                            >

                                                <GridItem rowSpan={1} colSpan={8} bg='white' >
                                                    <HStack>
                                                        <Text fontSize={'lg'}>Table:{table.tableId}</Text>
                                                        <Text fontSize={'lg'}>Game:{table.gameName}</Text>
                                                    </HStack>
                                                </GridItem>
                                                <GridItem rowSpan={1} colSpan={8} bg={'white'}>
                                                    <FormControl display='flex' alignItems='center'>
                                                        <FormLabel htmlFor='auto-play' mb='0'>
                                                            Enable AutoPlay?
                                                        </FormLabel>
                                                        <Switch
                                                            id='auto-play'
                                                            isChecked={table.autoPlay}
                                                            onChange={(e) => handleOnClickAutoPlayToggle(e, {table, toast, dispatch })}

                                                        />
                                                    </FormControl>
                                                </GridItem>

                                                <GridItem colSpan={2} bg='white' >
                                                    <Field name='pybTimer'>
                                                        {({ field, form }) => (
                                                            <FormControl>
                                                                <FormLabel>PYB Timer</FormLabel>
                                                                <NumberInput
                                                                    value={props.values.pybTimer}
                                                                    onChange={props.handleChange('pybTimer')}
                                                                    max={30}
                                                                    min={10}
                                                                >
                                                                    <NumberInputField />
                                                                    <NumberInputStepper>
                                                                        <NumberIncrementStepper />
                                                                        <NumberDecrementStepper />
                                                                    </NumberInputStepper>
                                                                </NumberInput>
                                                            </FormControl>
                                                        )}
                                                    </Field>
                                                </GridItem>
                                                <GridItem colSpan={2} bg='white' >
                                                    <Field name='drawTimer'>
                                                        {({ field, form }) => (
                                                            <FormControl>
                                                                <FormLabel>Card Draw Timer</FormLabel>
                                                                <NumberInput
                                                                    value={props.values.drawTimer}
                                                                    onChange={props.handleChange('drawTimer')}
                                                                    max={5}
                                                                    min={2}
                                                                >
                                                                    <NumberInputField />
                                                                    <NumberInputStepper>
                                                                        <NumberIncrementStepper />
                                                                        <NumberDecrementStepper />
                                                                    </NumberInputStepper>
                                                                </NumberInput>
                                                            </FormControl>
                                                        )}
                                                    </Field>
                                                </GridItem>
                                                <GridItem colSpan={2} bg='white' >
                                                    <Field name='resultTimer'>
                                                        {({ field, form }) => (
                                                            <FormControl>
                                                                <FormLabel>Game Result Timer</FormLabel>
                                                                <NumberInput
                                                                    value={props.values.resultTimer}
                                                                    onChange={props.handleChange('resultTimer')}
                                                                    max={10}
                                                                    min={5}
                                                                >
                                                                    <NumberInputField />
                                                                    <NumberInputStepper>
                                                                        <NumberIncrementStepper />
                                                                        <NumberDecrementStepper />
                                                                    </NumberInputStepper>
                                                                </NumberInput>
                                                            </FormControl>
                                                        )}
                                                    </Field>
                                                </GridItem>
                                                <GridItem colSpan={2} bg='white' textAlign={'center'} paddingTop={'15%'} >
                                                    <Button
                                                        size={'sm'}
                                                        mt={2}
                                                        colorScheme='teal'
                                                        isLoading={props.isSubmitting}
                                                        type='submit'
                                                    >
                                                        Submit
                                                    </Button>
                                                </GridItem>
                                            </Grid>

                                    </Form>
                                )}
                            </Formik>
                        )}
                    </VStack>
                </ModalBody>
                {/* <ModalFooter style={{ justifyContent: 'center', backgroundColor: 'black' }}>
                    <Button colorScheme='gray' onClick={onClose}>Exit</Button>
                </ModalFooter> */}
            </ModalContent>
        </Modal>
    )
}

export default Configuration


