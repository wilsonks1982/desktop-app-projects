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
import { changePasswordOff } from '../../../../store/slices/admin/cageSlice'


/*
Modal:A modal is a dialog that focuses the user's attension exclussively on an 
information via a window that overlaid on primary content.
*/
function ChangePassword() {
    const dispatch = useDispatch()
    const {modals: {changePassword: isOpenChangePassword}} = useSelector((state) => state.cage)

    return (
        <Modal onClose={() => dispatch(changePasswordOff())} size={'full'} isOpen={isOpenChangePassword}>
            <ModalOverlay  />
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
                        <Button color={'black'} colorScheme='gray' onClick={() => dispatch(changePasswordOff())}>Exit</Button>
                        <Spacer />
                        CHANGE PASSWORD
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

export default ChangePassword