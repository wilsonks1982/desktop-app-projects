import { radioAnatomy } from '@chakra-ui/anatomy'
import { createMultiStyleConfigHelpers } from '@chakra-ui/react'

const { definePartsStyle, defineMultiStyleConfig } =
  createMultiStyleConfigHelpers(radioAnatomy.keys)

const baseStyle = definePartsStyle({
  // define the part you're going to style
  control: {
    width: '2rem',
    height: '2rem',
    borderRadius: '18px', // change the border radius
    borderColor: 'blue.500', // change the border color
  },
})

export const radioTheme = defineMultiStyleConfig({ baseStyle })