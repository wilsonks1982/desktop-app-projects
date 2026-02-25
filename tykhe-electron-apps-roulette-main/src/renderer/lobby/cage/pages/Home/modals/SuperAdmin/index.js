import React, { useEffect, useRef } from 'react'
import { ActionButtons, CloseButtonArea, Container, HeaderClass, ModalContainer, RecordButtons, RedActionButtons, SubHeaderClass } from './style'
import { Heading, VStack, Button } from '@chakra-ui/react'
import { useDispatch, useSelector } from 'react-redux'

import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalFooter,
  ModalBody,
  ModalCloseButton,
} from '@chakra-ui/react'

import { alertClearRecordsOn, betRecordsOn, cashierOn, cashRecordsOn, changePasswordOn, clearRecordsOn, configurationOn, logRecordsOn, roundRecordsOn, superAdminOff, winRecordsOn } from '../../../../store/slices/admin/cageSlice'


function SuperAdmin() {
  const dispatch = useDispatch()
  const modalRef = useRef(null)
  const { modals: { superAdmin: isOpenSuperAdmin } } = useSelector((state) => state.cage)


  return (
    <Modal onClose={() => dispatch(superAdminOff())} size={'full'}  isOpen={isOpenSuperAdmin}>
      <ModalOverlay  />
      <ModalContent bg='#000' >
          
          <Container style={{scale: `.9`}}>
            <Heading  size='lg' alignSelf={'start'} noOfLines={1} className={HeaderClass}>ATTENDANT MODE</Heading>
            <Heading  size='sm' noOfLines={1} className={SubHeaderClass}>SUPERADMIN</Heading>

            <ActionButtons>
              <VStack
                spacing={2}
                align='stretch'
              >
                <Button size={'sm'} onClick={() => dispatch(configurationOn())} colorScheme='gray'>CONFIGURATIONS</Button>
                <Button size={'sm'} onClick={() => dispatch(cashierOn())} colorScheme='gray'>CASHIER </Button>
              </VStack>
            </ActionButtons>
            <RecordButtons>
              <VStack
                spacing={2}
                align='stretch'
              >
                <Button size={'sm'} onClick={() => dispatch(betRecordsOn())} colorScheme='gray'>BET RECORDS</Button>
                <Button size={'sm'} onClick={() => dispatch(cashRecordsOn())} colorScheme='gray'>CASH IN/OUT RECORDS</Button>
                <Button size={'sm'} onClick={() => dispatch(winRecordsOn())} colorScheme='gray'>WIN RECORDS</Button>
                <Button size={'sm'} onClick={() => dispatch(roundRecordsOn())} colorScheme='gray'>ROUND RECORDS</Button>
                <Button size={'sm'} onClick={() => dispatch(changePasswordOn())} colorScheme='gray'>CHANGE PASSWORD</Button>
                <Button size={'sm'} onClick={() => dispatch(logRecordsOn())} colorScheme='gray'>LOGS</Button>

              </VStack>
            </RecordButtons>
            <RedActionButtons>
              <VStack
                spacing={2}
                align='stretch'
              >
                <Button size={'sm'} onClick={() => dispatch(alertClearRecordsOn())} colorScheme='orange'>CLEAR ALL</Button>
              </VStack>
            </RedActionButtons>

            <CloseButtonArea >
              <Button size={'sm'} colorScheme='gray' onClick={() => dispatch(superAdminOff())}>Exit</Button>
            </CloseButtonArea>

          </Container>
      </ModalContent>
    </Modal>
  )


}

export default SuperAdmin
