import { Box, useRadio } from "@chakra-ui/react"
import React from "react"
import { ANDAR_COLOR, BAHAR_COLOR } from "../../../../constants/colors/andarbahar"

export function RadioCard(props) {
    const {value, ...rest} = props
    const { getInputProps, getCheckboxProps } = useRadio(props)
  
    const input = getInputProps()
    const checkbox = getCheckboxProps()

    const bg = 
        value == 'Andar' ? 
          {
            bg: ANDAR_COLOR,
            color: 'white',
            borderColor: ANDAR_COLOR,
          }  
        : {
            bg: BAHAR_COLOR,
            color: 'white',
            borderColor: BAHAR_COLOR,
          }; 
    

    return (
      <Box as='label' w='100px'>
        <input {...input} />
        <Box
          {...checkbox}
          cursor='pointer'
          borderWidth='1px'
          borderRadius='md'
          boxShadow='md'
          minW='38'
          _checked={bg}
          _focus={{
            boxShadow: 'outline',
          }}
          px={4}
          py={10}
          fontSize='2xl'
          textAlign='center'
        >
          {props.children}
        </Box>
      </Box>
    )
  }