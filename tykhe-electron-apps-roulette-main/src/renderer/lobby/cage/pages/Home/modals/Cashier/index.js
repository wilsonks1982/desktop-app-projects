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
    Spacer
} from '@chakra-ui/react'
import { cashierOff } from '../../../../store/slices/admin/cageSlice'
import BankingAccountTab from '../../../BankingPage/banking/BankingAccountTab'

import PatternImg from '../../../../assets/images/background-pattern.webp'

/*
Modal:A modal is a dialog that focuses the user's attension exclussively on an 
information via a window that overlaid on primary content.
*/
function Cashier() {
    const dispatch = useDispatch()
    const { modals: { cashier: isOpenCashier } } = useSelector((state) => state.cage)

    return (
        <Modal onClose={() => dispatch(cashierOff())} size={'full'} isOpen={isOpenCashier}>
            <ModalOverlay />
            <ModalContent id='banking-records-content' style={{overflow: 'none', backgroundImage: `url(${PatternImg})`}}>
                <ModalCloseButton />
                <ModalBody style={{
                        paddingInlineStart: '0px',
                        paddingInlineEnd: '0px',
                        paddingTop: '0px',
                        scale: `.90` 
                    }} >
                    <BankingAccountTab />
                </ModalBody>

            </ModalContent>
        </Modal>
    )
}

export default Cashier