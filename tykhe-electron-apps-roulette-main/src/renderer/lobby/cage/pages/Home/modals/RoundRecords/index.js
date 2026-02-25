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
import { roundRecordsOff } from '../../../../store/slices/admin/cageSlice'
import RoundRecordsTable from '../../components/RoundRecordsTable'
import PatternImg from '../../../../assets/images/background-pattern.webp'

/*
Modal:A modal is a dialog that focuses the user's attension exclussively on an 
information via a window that overlaid on primary content.
*/
function RoundRecords() {
    const dispatch = useDispatch()
    const {modals: {roundRecords: isOpenRoundRecords}} = useSelector((state) => state.cage)

    return (
        <Modal id='round-records-modal' onClose={() => dispatch(roundRecordsOff())} size={'full'} isOpen={isOpenRoundRecords}>
            <ModalOverlay id='round-records-overlay'  />
            <ModalContent id='round-records-content' style={{overflow: 'none', backgroundImage: `url(${PatternImg})`}}>
                <ModalCloseButton />
                <ModalBody
                    id='round-records-body'
                    style={{
                        overflow: 'none',
                        paddingInlineStart: '0px',
                        paddingInlineEnd: '0px',
                        paddingTop: '0px',
                        scale: `.9`,
                    }}
                 >
                    <RoundRecordsTable  />
                    
                </ModalBody>

            </ModalContent>
        </Modal>
    )
}

export default RoundRecords