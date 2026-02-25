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
import { betRecordsOff } from '../../../../store/slices/admin/cageSlice'
import BetRecordsTable from '../../components/BetRecordsTable'

import PatternImg from '../../../../assets/images/background-pattern.webp'

/*
Modal:A modal is a dialog that focuses the user's attension exclussively on an 
information via a window that overlaid on primary content.
*/
function BetRecords() {
    const dispatch = useDispatch()
    const { modals: { betRecords: isOpenBetRecords } } = useSelector((state) => state.cage)

    return (
        <Modal id='bet-records' onClose={() => dispatch(betRecordsOff())} size={'full'} isOpen={isOpenBetRecords}>
            <ModalOverlay id='bet-records-overlay' />
            <ModalContent id='bet-records-content' style={{overflow: 'none', backgroundImage: `url(${PatternImg})`}}>
                <ModalCloseButton />
                <ModalBody
                    id='bet-records-body'
                    style={{
                        overflow: 'none',
                        paddingInlineStart: '0px',
                        paddingInlineEnd: '0px',
                        paddingTop: '0px',
                        scale: `.9` 
                    }}
                >
                    <BetRecordsTable />

                </ModalBody>

            </ModalContent>
        </Modal>
    )
}

export default BetRecords