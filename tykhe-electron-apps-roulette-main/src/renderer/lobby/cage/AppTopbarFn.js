import React from "react";
import { Dragggable, TopBarContainer } from "./style";
import screenfull from 'screenfull';

import { Button, Icon, IconButton, Portal, Spacer } from '@chakra-ui/react'
import { ChevronDownIcon } from "@chakra-ui/icons";
import { FaExpand,FaCompress } from 'react-icons/fa';

function AppTopbarFn({
  
}) {


  return (
    <TopBarContainer>
      <Spacer className={Dragggable} />
      <IconButton 
        onClick={() => {if (screenfull.isEnabled) {screenfull.toggle();}}} 
        colorScheme='grey' 
        aria-label='Expand' 
        icon={<Icon as={FaExpand} />} 
      />     
    </TopBarContainer>
  );
}

export default AppTopbarFn;
