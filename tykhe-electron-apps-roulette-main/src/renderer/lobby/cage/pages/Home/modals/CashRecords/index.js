import React from 'react'
import { useDispatch, useSelector } from 'react-redux'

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
  } from '@chakra-ui/react'
import { cashRecordsOff } from '../../../../store/slices/admin/cageSlice'
import CashRecordsTable from '../../components/CashRecordsTable'

import PatternImg from '../../../../assets/images/background-pattern.webp'

/*
Modal:A modal is a dialog that focuses the user's attension exclussively on an 
information via a window that overlaid on primary content.
*/
function CashRecords() {
    const dispatch = useDispatch()
    const {modals: {cashRecords: isOpenCashRecords}} = useSelector((state) => state.cage)

    return (
        <Modal onClose={() => dispatch(cashRecordsOff())} size={'full'} isOpen={isOpenCashRecords}>
            <ModalOverlay  />
            <ModalContent  id='cash-records-content' style={{overflow: 'none', backgroundImage: `url(${PatternImg})`}}>
                <ModalCloseButton />
                <ModalBody style={{
                    // scale: `${window.scaleRatio}`
                    scale: `.9` 
                    }}>
                    <CashRecordsTable />
                </ModalBody>

            </ModalContent>
        </Modal>
    )
}

export default CashRecords