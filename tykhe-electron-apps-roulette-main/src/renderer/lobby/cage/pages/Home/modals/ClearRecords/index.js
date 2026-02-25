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
import { clearRecordsOff } from '../../../../store/slices/admin/cageSlice'


/*
Modal:A modal is a dialog that focuses the user's attension exclussively on an 
information via a window that overlaid on primary content.
*/
function ClearRecords() {
    const dispatch = useDispatch()
    const { modals: { clearRecords: isOpenClearRecords } } = useSelector((state) => state.cage)

    return (
        <Modal onClose={() => dispatch(clearRecordsOff())} size={'full'} isOpen={isOpenClearRecords}>
            <ModalOverlay />
            <ModalContent>
                {/* <ModalHeader
                    style={{
                        fontSize: '30px',
                        fontFamily: 'Roboto',
                        textAlign: 'center',
                        color: 'whitesmoke',
                        backgroundColor: 'darkseagreen'
                    }}
                >
                    <Flex>
                        <Button color={'black'} colorScheme='gray' onClick={() => dispatch(clearRecordsOff())}>Exit</Button>
                        <Spacer />
                        CLEAR RECORDS
                        <Spacer />
                    </Flex>
                </ModalHeader> */}
                <ModalCloseButton />
                <ModalBody style={{
                    // scale: `${window.scaleRatio}`
                    scale: `.9` 
                    }}>

                </ModalBody>

            </ModalContent>
        </Modal>
    )
}

export default ClearRecords