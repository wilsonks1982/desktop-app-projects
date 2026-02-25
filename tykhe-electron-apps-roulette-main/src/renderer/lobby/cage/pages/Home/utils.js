import React from "react";
import { Box } from "@chakra-ui/react";
import { adminTableUpdate } from "../../store/slices/admin/adminSlice";
import { alertClearRecordsOff, configurationOff } from "../../store/slices/admin/cageSlice";

export const handleOnClickAutoPlayToggle = (e, props) => {

    const { table: { tableId}, dispatch, toast } = props

    dispatch(adminTableUpdate({MessageType: "TOGGLE_AUTO_PLAY", tableId: tableId}))

    dispatch(configurationOff())

    toast({
        title: 'Message Sent.',
        duration: 1000,
        isClosable: true,
        position: 'top-right',
        render: () => (
            <Box color='white' p={1} bg='red.500' fontSize='sm' maxW='sm' borderWidth='1px' borderRadius='sm' >
                Auto Play Toggle Command Sent.
            </Box>
        )
    })
}

export const handleOnClickClearRecords = (e, props) => {

    const { dispatch, toast } = props

    dispatch(adminTableUpdate({MessageType: "CLEAR_RECORDS_COMMAND"}))

    dispatch(alertClearRecordsOff())

}
