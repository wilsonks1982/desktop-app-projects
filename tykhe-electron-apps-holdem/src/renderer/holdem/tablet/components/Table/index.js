import React from 'react'
import { Wrap, WrapItem } from '@chakra-ui/react'
import { Center } from '@chakra-ui/react'
import { formatRupee } from '../../utils/functions/formatRupee'
import Card from '../Card'
import { 
    CancelGameBtn,
    ContinueBtn,
    DealerImage,
    FlopCard1, 
    FlopCard2, 
    FlopCard3, 
    GameMessage, 
    MainPotImage, 
    MainPotMeter, 
    MainPotMeterImage, 
    NewGameBtn, 
    NewGameText, 
    ReElectionBtn, 
    RiverCard, 
    SkipElectionBtn, 
    TableHeader, 
    TurnCard ,
    WagerMeter,
    TableLimitsText,
    GameTypeText,
    RakeText,
    GameIdText,
    SidePotsArea,
    BtnTxt,
    BtnTxtAmount,
} from './style'
import { useDispatch, useSelector } from 'react-redux'
import { tableSelector } from '../../store/selectors'




function Table({
    configData,
    roundId = 0,
    seats = [],
    sidePots = [],
    action = "",
    potAmount,
    tableWager,
    gameCards,
    stage = "1" ,
    electDealer,
    cancelGame,
    newGame,
    selected
}) {

    const playingIds = seats.filter(seat => !seat.gameStatus.toUpperCase().includes("SIT") &&!seat.gameStatus.toUpperCase().includes("ALL"))                                                  
                            .map(seat => seat.id)                                                  
    
    const {pokerVariant, betLimit, rakePercent, blind} = configData
    
    return (
    <React.Fragment>

        {/* {
        sidePots.length > 0
        ? <SidePotsArea>
            <Wrap>
              {
                sidePots.map((item, index) => (
                  <WrapItem key={index}>
                    <Center w={'250px'} h='100px' bg={'darkseagreen'} style={{flexDirection: 'column'}}>
                      <BtnTxt style={{width: '100px', color: 'brown', fontWeight: '800'}}>{formatRupee(item.capAmount * [item.ids.length + playingIds.length] + item.foldAmount)}</BtnTxt>
                      <BtnTxtAmount style={{width: '250px', color: 'darkgreen', fontWeight: '800'}}>[{item.ids.map(id => {return String(id + 1) + ","})}{playingIds.map(id => {return String(id + 1) + ","})}]</BtnTxtAmount>
                    </Center>
                  </WrapItem>
                ))
              }
            </Wrap>
          </SidePotsArea>
        : null
        } */}



    </React.Fragment>
  )
}

export default Table