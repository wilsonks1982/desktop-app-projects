import React, { useRef } from 'react'
import { useDispatch, useSelector } from 'react-redux'

import { 
    AlertDialog, 
    AlertDialogBody, 
    AlertDialogContent, 
    AlertDialogOverlay, 
    AlertDialogHeader, 
    AlertDialogFooter, 
    Button 
} from '@chakra-ui/react'
import { alertClearRecordsOff } from '../../../store/slices/admin/cageSlice'
import { adminTableUpdate } from '../../../store/slices/admin/adminSlice'

function ClearRecordsAlert() {
  const cancelRef = useRef()
  const dispatch = useDispatch() 
  const {alerts: {clearRecords: isClearRecordsAlertOn = false}} = useSelector(state => state.cage) 
  return (
    <AlertDialog
    isOpen={isClearRecordsAlertOn}
    leastDestructiveRef={cancelRef}
    onClose={() => dispatch(alertClearRecordsOff())}
    motionPreset='scale'
    isCentered
  >
    <AlertDialogOverlay style={{
      // scale: `${window.scaleRatio}`
      scale: `.9` 
      }}>
      <AlertDialogContent >
        <AlertDialogHeader fontSize='lg' fontWeight='bold'>
          Clear Records Approval
        </AlertDialogHeader>

        <AlertDialogBody>
          Are you sure? You can't undo this action afterwards.
        </AlertDialogBody>

        <AlertDialogFooter>
          <Button size={'sm'} ref={cancelRef} onClick={() => dispatch(alertClearRecordsOff())}>
            Cancel
          </Button>
          <Button size={'sm'} colorScheme='red' onClick={(e) => {
            dispatch(adminTableUpdate({MessageType: "CLEAR_RECORDS_COMMAND"}))              
            dispatch(alertClearRecordsOff())
          }} ml={3}>
            Approve
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialogOverlay>
  </AlertDialog>

  )
}

export default ClearRecordsAlert