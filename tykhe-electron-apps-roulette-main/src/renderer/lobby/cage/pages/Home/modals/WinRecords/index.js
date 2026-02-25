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
import { winRecordsOff } from '../../../../store/slices/admin/cageSlice'
import WinRecordsTable from '../../components/WinRecordsTable'
import PatternImg from '../../../../assets/images/background-pattern.webp'


/*
Modal:A modal is a dialog that focuses the user's attension exclussively on an 
information via a window that overlaid on primary content.
*/
function WinRecords() {
    const dispatch = useDispatch()
    const {modals: {winRecords: isOpenWinRecords}} = useSelector((state) => state.cage)

    return (
        <Modal id='win-records'  onClose={() => dispatch(winRecordsOff())} size={'full'} isOpen={isOpenWinRecords}>
            <ModalOverlay id='win-records-overlay' />
            <ModalContent id='win-records-content' style={{overflow: 'none', backgroundImage: `url(${PatternImg})`}}>
                <ModalCloseButton />
                <ModalBody
                    id='win-records-body'
                    style={{
                        overflow: 'none',
                        paddingInlineStart: '0px',
                        paddingInlineEnd: '0px',
                        paddingTop: '0px',
                        scale: `.9`
                    }}
                 >
                    <WinRecordsTable  />
                    
                </ModalBody>

            </ModalContent>
        </Modal>
    )
}

export default WinRecords