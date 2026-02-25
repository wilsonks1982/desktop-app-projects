import React from "react";
import { Box } from "@chakra-ui/react";
import { adminTableInfoOff, adminTableInfoOn, adminTableUpdate } from "../../store/slices/admin/adminSlice";
import { gsap } from "gsap";

export const handleOnClickToggleAutoPlay = (e, props) => {

  const { dispatch, toast } = props

}

export const handleOnClickStartBtnImg = (e, props) => {

  const { dispatch, toast } = props

  dispatch(
    adminTableUpdate({
      MessageType: "START_GAME_COMMAND"
    })
  )

  toast({
    title: 'Message Sent.',
    duration: 1000,
    isClosable: true,
    position: 'top-right',
    render: () => (
      <Box color='white' p={1} bg='green.500' fontSize='sm' maxW='sm' borderWidth='1px' borderRadius='sm' >
        Start Game.
      </Box>
    )
  })
}

export const handleOnClickResetBtnImg = (e, props) => {

  const { dispatch, toast } = props


  dispatch(
    adminTableUpdate({
      MessageType: "RESET_GAME_COMMAND"
    })
  )

  toast({
    title: 'Message Sent.',
    duration: 1000,
    isClosable: true,
    position: 'top-right',
    render: () => (
      <Box color='white' p={1} bg='red.500' fontSize='sm' maxW='sm' borderWidth='1px' borderRadius='sm' >
        Reset Game.
      </Box>
    )
  })
}



export const handleOnClickInfoOffImg = (e, props) => {
  const { dispatch, toast } = props


  dispatch(
    adminTableUpdate({
      MessageType: "INFO_TURN_OFF_COMMAND"
    })
  )

  dispatch(adminTableInfoOff())

  toast({
    title: 'Message Sent.',
    duration: 1000,
    isClosable: true,
    position: 'top-right',
    render: () => (
      <Box color='white' p={1} bg='red.500' fontSize='sm' maxW='sm' borderWidth='1px' borderRadius='sm' >
        Info Turn Off.
      </Box>
    )
  })
}

export const handleOnClickInfoOnImg = (e, props) => {

  const { dispatch, toast } = props


  dispatch(
    adminTableUpdate({
      MessageType: "INFO_TURN_ON_COMMAND"
    })
  )

  dispatch(adminTableInfoOn())

  toast({
    title: 'Message Sent.',
    duration: 1000,
    isClosable: true,
    position: 'top-right',
    render: () => (
      <Box color='white' p={1} bg='red.500' fontSize='sm' maxW='sm' borderWidth='1px' borderRadius='sm' >
        Info Turn On.
      </Box>
    )
  })

}
