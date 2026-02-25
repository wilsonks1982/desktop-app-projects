import React, { useEffect, useState, useRef, Fragment } from "react";
import { connect, useDispatch, useSelector } from "react-redux";
import { applySpec } from "ramda";
import { ScrollPanel } from 'primereact/scrollpanel';
import checkBtnImage from "../../assets/images/buttons/CheckBtnImg.png"
import {
  AlertDialog,
  AlertDialogBody,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogContent,
  AlertDialogOverlay,
  Text,
} from '@chakra-ui/react'

import { 
  Button, 
} from '@chakra-ui/react'

import {
  Slider,
  SliderTrack,
  SliderFilledTrack,
  SliderThumb,
  SliderMark,
} from "@chakra-ui/react";

import {
  cashierTransactionsSelector,
  foldBetValueSumSeatsSelector,
  playersSelector,
  playerIdSelector,
  seatsSelector,
  tableSelector,
  playerBetsSumSelector,
  playerLastWinSelector,
  playerLastBetSelector,
} from "../../store/selectors";

import playersActions from "../../store/actions/players";
import adminActions from "../../store/actions/admin";
import { 
  Container,
  PlayerHeader,

  AllInBtn,
  FoldBtn,
  CheckBtn,
  BetBtn,
  BetSliderArea,
  RaiseBtn,
  RaiseSliderArea,
  BtnTxt,
  CallBtn,
  BtnTxtAmount,
  PlusButton,
  MinusButton,
  VideoContainer,
  WinHand,
  WinAmount,
  LostHand,
  LostMessage,
  AnimatedGradientText,
  MainPotContainer,
  MainPotMeter,
  SidePotsArea,
  GameName
} from "./style";



import Table from "../../components/Table";
import Seat from "../../components/Seat";
import { formatRupee } from "../../utils/functions/formatRupee";
import VideoPlayer from "../../components/VideoPlayer/VideoPlayer";
import soundActions from "../../store/actions/sound"

function PlayerPage({
  userId,
  table,
  tableWager,
  seats,
  playerBetsSum,
  playerLastBet,
  playerLastWin,
  electDealer,
  cancelGame,
  newGame,
  foldHand,
  checkHand,
  raiseHand,
  betHand,
  callHand
})  {
  
    const dispatch = useDispatch();
    const [active, setActive] = useState(false);
    const [currentTurnSeat, setCurrentTurnSeat] = useState(null);
    const [currentBetAmount, setCurrentBetAmount] = useState(0)

    const [minHandBetAmount, setMinHandBetAmount] = useState(0);
    const [minHandRaiseAmount, setMinHandRaiseAmount] = useState(0);
    const [handBetAmount, setHandBetAmount] = useState(0);
    const [handRaiseAmount, setHandRaiseAmount] = useState(0);

    const [foldActionFlag, setFoldActionFalg] = useState(false)
    const [allInActionFlag, setAllInActionFlag] = useState(false)

    const foldCancelRef = useRef() //To note most non destructive button
    const allInCancelRef = useRef() //To note most non destructive button

    const {REACT_APP_API_ORIGIN = `http://${window.location.host}`} = window 
    const {winners = []} = table
    const winnerIndex = winners.findIndex(w => w.id == (+userId - 1))
    const {hand = "", id = -1, cards: winningCards = [], winAmount = 0} = winnerIndex != -1 ? winners[winnerIndex] : {}

    const dialogSetFuncMap = {
      'fold': setFoldActionFalg,
      'allIn':setAllInActionFlag
    }

    const onOpen = (name) => {
      dialogSetFuncMap[`${name}`](true);
    }

    const onHide = (name) => {
      dialogSetFuncMap[`${name}`](false);
    }

    const onSubmitFold = () => {
      foldHand({ MessageType: "FOLD_HAND", uid: userId })
      dispatch(soundActions.play.button())
      onHide('fold')
    }

    const onSubmitAllIn = () => {
      callHand({ MessageType: "ALL_IN", uid: userId })
      dispatch(soundActions.play.button())
      onHide('allIn')
    }

    const onCheckButtonClick = () => {
      checkHand({ MessageType: "CHECK_HAND", uid: userId })
      dispatch(soundActions.play.button())
    }

    const onCallButtonClick = () => {
      if(handBetAmount >= currentTurnSeat.balance) {
        callHand({ MessageType: "ALL_IN", uid: userId })
        dispatch(soundActions.play.button())
      } else {
        callHand({ MessageType: "CALL_HAND", uid: userId })
        dispatch(soundActions.play.button())
      }
    }

    const onBetButtonClick = () => {
      if(handBetAmount == currentTurnSeat.balance) {
        callHand({ MessageType: "ALL_IN", uid: userId })
        dispatch(soundActions.play.button())
      } else {
        betHand({MessageType: "BET_HAND", uid: userId, amount: handBetAmount,})
        dispatch(soundActions.play.button())
      }

    }

    const onRaiseButtonClick = () => {
      if(handRaiseAmount == currentTurnSeat.balance) {
        callHand({ MessageType: "ALL_IN", uid: userId })
        dispatch(soundActions.play.button())
      } else {
        raiseHand({MessageType: "RAISE_HAND", uid: userId, amount: handRaiseAmount,})
        dispatch(soundActions.play.button())
      }

    }

    const balanceAmount = currentTurnSeat ? currentTurnSeat.balance ? currentTurnSeat.balance: 0 :  0

    useEffect(() => {
        setHandBetAmount(table.betAmount); //Amount to Bet
        setMinHandBetAmount(table.betAmount); //Minimum Amount to Bet

        setHandRaiseAmount(table.raiseAmount); //Amount to Raise
        setMinHandRaiseAmount(table.raiseAmount); //Minimum Amount for a Raise
    }, [table, seats]);

    useEffect(() => {
        // const updatedSeats = seats.map((seat) => {
        // if((seat.uid == userId) && (!active) && (seat.cards.length > 0) && (table.stage != "2" )) {
        //     /* We need to hide cards and hint */
        //     if(seat.cards.length == 1) return {...seat, cards: ["xx"] , hint: "" }
        //     else return {...seat, cards: ["xx", "xx"], hint: "" }
        // } else return {...seat}
        // })

        setCurrentTurnSeat(seats.find(seat => seat.uid == userId));
        setCurrentBetAmount(currentTurnSeat ? currentTurnSeat.bets[0] ? currentTurnSeat.bets[0]: 0 :  0)
    }, [table, seats, userId, active]);


    useEffect(() => {
      if(winners.length > 0 && winnerIndex != -1) {
        dispatch(soundActions.play.win())
      }
    }, [winners, winnerIndex])

    function handleOnTap ()  { setActive(!active)}
  

    const onRaiseMinusButtonClick = () => {
      const updatedAmount = handRaiseAmount - table.raiseAmount
      if(updatedAmount >= minHandRaiseAmount) setHandRaiseAmount(updatedAmount) 
      else setHandRaiseAmount(table.raiseAmount)
    }

    const onRaisePlusButtonClick = () => {
      const updatedAmount = handRaiseAmount + table.raiseAmount
      if(updatedAmount < balanceAmount) setHandRaiseAmount(updatedAmount)
    }

    const onBetMinusButtonClick = () => {
      const updatedAmount = handBetAmount - table.betAmount
      if(updatedAmount >= minHandBetAmount) setHandBetAmount(updatedAmount)
      else setHandBetAmount(table.betAmount)
    }

    const onBetPlusButtonClick = () => {
      const updatedAmount = handBetAmount + table.betAmount
      if(updatedAmount < balanceAmount) setHandBetAmount(updatedAmount)
    }

    const playingIds = seats.filter(seat => !seat.gameStatus.toUpperCase().includes("SIT") &&
                                            !seat.gameStatus.toUpperCase().includes("FOLD") &&                                                  
                                            !seat.gameStatus.toUpperCase().includes("LOST") &&                                                  
                                            !seat.gameStatus.toUpperCase().includes("WIN") && 
                                            !seat.gameStatus.toUpperCase().includes("IN"))                                                  
                            .map(seat => seat.id)
    
    const totalSidePots = table.sidePots && table.sidePots.length > 0 ? table.sidePots.map(item => item.capAmount * [...new Set([...item.ids, ...playingIds])].length)
                              .reduce((result, current) => {return result + current}, 0) : 0;
    

    const {pokerVariant = 'Texas', betLimit = 'No Limit'} = table.configData || {}

    if (seats.length == 0) return null
    else return (
        <Container>

          <GameName pokerVariant={pokerVariant} betLimit={betLimit} />
          {table.sidePots.length > 0 && totalSidePots <= table.potAmount ? 
              <SidePotsArea>
                {
                  table.sidePots.map((item, index) => (
                    <MainPotContainer key={index}>
                      <MainPotMeter>{formatRupee(item.capAmount * [...new Set([...item.ids, ...playingIds])].length + item.foldAmount)}</MainPotMeter>
                    </MainPotContainer>
                  ))
                }
                {table.potAmount > 0 ? 
                    <MainPotContainer>
                      <MainPotMeter>{formatRupee(table.potAmount - totalSidePots)}</MainPotMeter>
                    </MainPotContainer>
                  : null
                }
              </SidePotsArea>
            : null  
          }

          {(table.sidePots.length == 0 || totalSidePots > table.potAmount) && table.potAmount > 0 ? 
            <SidePotsArea>
              <MainPotContainer>
                <MainPotMeter>{formatRupee(table.potAmount)}</MainPotMeter>
              </MainPotContainer>
            </SidePotsArea>
            : null
          }

          {winners.length > 0 && winnerIndex != -1 ? 
            <>
              <VideoContainer>
                <VideoPlayer url={`${REACT_APP_API_ORIGIN}/assets/videos/celebrationPlayers/celebrationPlayer.webm`} /> 
              </VideoContainer> : null
              <WinHand><Text
                      bgGradient={[
                        'linear(to-t, #BF953F, #FCF6BA, #B38728, #FBF5B7, #AA771C)',
                      ]}
                    bgClip='text'
                >{hand ? hand.toUpperCase() : ""}</Text></WinHand>
              <WinAmount>
                {winners.filter(w => w.id == (+userId - 1)).map((winner, index) =>
                  <Text
                      key={index}
                          bgGradient={[
                            'radial(#FFFFFF, #5d4a1f)',
                            'radial(#FEDB37, #8A6E2F)',
                            'linear(to-b, #FEDB37, #FFFFFF)',
                          ]}
                        bgClip='text'
                    >
                    {formatRupee(winner.winAmount)}  
                  </Text>
                  )}
                </WinAmount>
            </>
            : null
          }  
          {winners.length > 0 && winnerIndex == -1 ? 
            <>
              <LostMessage>{`Player ${winners[0].id + 1} Won Main Pot with ${winners[0].hand} Hand`}</LostMessage>
              <LostHand>{`You ${seats.length > 0 ? seats[+userId - 1].gameStatus: ""}, Total Bet was ${formatRupee(seats[+userId - 1].totalBet)}`}</LostHand>
            </>
            : null
          }  

          {currentTurnSeat ? <PlayerHeader>{currentTurnSeat.name}</PlayerHeader> : null }
            
          <Table
            configData={table.configData}
            roundId={table.roundId}
            seats={seats}
            sidePots={table.sidePots}
            action={table.action}
            stage={table.stage}
            gameType={table.gameType}
            rake={table.rake}
            blind={table.blind}
            potAmount={table.potAmount}
            tableWager={tableWager}
            gameCards={table.gameCards}
            electDealer={electDealer}
            cancelGame={cancelGame}
            newGame={newGame}
            selected={false}
          />

          {currentTurnSeat ? 
          <Seat 
              gameCards={table.gameCards}
              seat={currentTurnSeat}
              isDealer={currentTurnSeat.isDealer} 
              isSmallBet={currentTurnSeat.isSmallBet} 
              isBigBet={currentTurnSeat.isBigBet} 
              isTurn={currentTurnSeat.isTurn}
              gameStatus={currentTurnSeat.gameStatus}
              bets={currentTurnSeat.bets}
              cards={currentTurnSeat.cards}
              actions={currentTurnSeat.actions}
              balance={currentTurnSeat.balance}
              hint={currentTurnSeat.hint}
              gameId={table.roundId}
              totalBet={currentTurnSeat.totalBet}
              playerBetsSum={playerBetsSum}
              playerLastBet={playerLastBet}
              playerLastWin={playerLastWin}
              />
           : null}           


{/* actions[0] - Fold */}
{/* actions[1] - Check */}
{/* actions[2] - Raise & Its Slider */}
{/* actions[3] - Bet & Its Slider */}
{/* actions[4] - Call */}
{/* actions[5] - All In */}


{currentTurnSeat &&
          currentTurnSeat.actions &&
          currentTurnSeat.actions[0] ? (
            <FoldBtn onClick={() => onOpen('fold')}>
              <BtnTxt>{""}</BtnTxt>
            </FoldBtn>
          ) : null}

{betLimit == 'No Limit' &&
          currentTurnSeat &&
          currentTurnSeat.actions &&
          currentTurnSeat.actions[5] ? (
            <AllInBtn onClick={() => onOpen('allIn')}>
              <BtnTxt>{""}</BtnTxt>
              <BtnTxtAmount><Text
                      bgGradient={[
                        'linear(to-t, #BF953F, #FCF6BA, #B38728, #FBF5B7, #AA771C)',
                      ]}
                    bgClip='text'
                >{formatRupee(balanceAmount)}</Text></BtnTxtAmount>
            </AllInBtn>
          ) : null}



{currentTurnSeat &&
          currentTurnSeat.actions &&
          currentTurnSeat.actions[1] ? (
            <CheckBtn onClick={onCheckButtonClick}>
              <BtnTxt>{""}</BtnTxt>
            </CheckBtn>
          ) : null}

          {currentTurnSeat &&
          currentTurnSeat.actions &&
          currentTurnSeat.actions[2] ? (
            <RaiseBtn
              onClick={onRaiseButtonClick}
            >
              <BtnTxt>{""}</BtnTxt>
              <BtnTxtAmount><Text
                      bgGradient={[
                        'linear(to-t, #BF953F, #FCF6BA, #B38728, #FBF5B7, #AA771C)',
                      ]}
                    bgClip='text'
                >{formatRupee(handRaiseAmount)}</Text></BtnTxtAmount>
            </RaiseBtn>
          ) : null}

          
          {
          betLimit != 'Limit' &&
          currentTurnSeat &&
          currentTurnSeat.actions &&
          currentTurnSeat.actions[2] ? (
            <Fragment>
              {/* <MinusButton onClick={onRaiseMinusButtonClick} />
              <PlusButton onClick={onRaisePlusButtonClick} /> */}
              <RaiseSliderArea>
                <Slider
                  value={handRaiseAmount}
                  min={minHandRaiseAmount}
                  orientation='vertical'
                  step={100}
                  max={ betLimit == 'No Limit' ? balanceAmount - table.raiseAmount : table.potLimit <= balanceAmount ? table.potLimit : balanceAmount}
                  aria-label="slider-raise"
                  onChange={(e) => {
                    setHandRaiseAmount(e);
                  }}
                >
                  <SliderMark
                    value={handRaiseAmount}
                    textAlign="center"
                    bgGradient='radial(red.900, red.600)'
                    color="white"
                    mt={'-14'}
                    ml={'-232px'}
                    w={'min-content'}
                    minW={'200px'}
                    h={'50px'}
                    fontFamily={'Rubik'}
                    fontWeight={'600'}
                    fontSize={'2rem'}
                    lineHeight={'150%'}
                    marginBottom={'-24px'}
                    borderRadius={'0% 50% 50% 0%'}
                    zIndex={'100'}
                  >
                    <Text
                      bgGradient={[
                        'linear(to-t, #BF953F, #FCF6BA, #B38728, #FBF5B7, #AA771C)',
                      ]}
                    bgClip='text'
                >{formatRupee(handRaiseAmount)}</Text>
                  </SliderMark>

                  <SliderTrack boxSize={8} bg={'red.900'}  >
                    <SliderFilledTrack bgGradient='linear(to-r, red.400, red.900)'/>
                  </SliderTrack>
                  <SliderThumb boxSize={14} bgGradient='radial(#BF953F, #FCF6BA, #B38728, #FBF5B7, #AA771C)'  />
                </Slider>
              </RaiseSliderArea>
            </Fragment>
          ) : null}


          {currentTurnSeat &&
          currentTurnSeat.actions &&
          currentTurnSeat.actions[3] ? (
            <BetBtn
              onClick={onBetButtonClick}
            >
              <BtnTxt>{""}</BtnTxt>
              <BtnTxtAmount><Text
                      bgGradient={[
                        'linear(to-t, #BF953F, #FCF6BA, #B38728, #FBF5B7, #AA771C)',
                      ]}
                    bgClip='text'
                >{formatRupee(handBetAmount)}</Text></BtnTxtAmount>
            </BetBtn>
          ) : null}

          {
            betLimit != 'Limit' &&
          currentTurnSeat &&
          currentTurnSeat.actions &&
          currentTurnSeat.actions[3] ? (
            <Fragment>
              {/* <MinusButton onClick={onBetMinusButtonClick} />
              <PlusButton onClick={onBetPlusButtonClick} /> */}
              <BetSliderArea>
                <Slider
                  value={handBetAmount}
                  min={minHandBetAmount}
                  orientation='vertical'
                  step={100}
                  max={betLimit == 'No Limit' ? balanceAmount - table.betAmount: table.potLimit <= balanceAmount ? table.potLimit : balanceAmount}
                  aria-label="slider-bet"
                  onChange={(e) => {setHandBetAmount(e);}}
                >
                  <SliderMark
                    value={handBetAmount}
                    textAlign="center"
                    bgGradient='radial(red.900, red.600)'
                    color="white"
                    mt={'-14'}
                    ml={'-232px'}
                    w={'min-content'}
                    minW={'200px'}
                    h={'50px'}
                    fontFamily={'Rubik'}
                    fontWeight={'600'}
                    fontSize={'2rem'}
                    lineHeight={'150%'}
                    marginBottom={'-24px'}
                    borderRadius={'0% 50% 50% 0%'}
                    zIndex={'100'}
                  >
                    <Text
                      bgGradient={[
                        'linear(to-t, #BF953F, #FCF6BA, #B38728, #FBF5B7, #AA771C)',
                      ]}
                    bgClip='text'
                >{formatRupee(handBetAmount)} </Text>
                  </SliderMark>

                  <SliderTrack boxSize={8} bg={'red.900'}  >
                    <SliderFilledTrack bgGradient='linear(to-r, red.400, red.900)'/>
                  </SliderTrack>
                  <SliderThumb boxSize={16} bgGradient='radial(#BF953F, #FCF6BA, #B38728, #FBF5B7, #AA771C)'  />
                </Slider>
              </BetSliderArea>
            </Fragment>
          ) : null}


          {currentTurnSeat &&
          currentTurnSeat.actions &&
          currentTurnSeat.actions[4] ? (
            <CallBtn onClick={onCallButtonClick}>
              <BtnTxt>{""}</BtnTxt>
              <BtnTxtAmount><Text
                      bgGradient={[
                        'linear(to-t, #BF953F, #FCF6BA, #B38728, #FBF5B7, #AA771C)',
                      ]}
                    bgClip='text'
                >{formatRupee(handBetAmount)}</Text></BtnTxtAmount>
            </CallBtn>
          ) : null}


        <AlertDialog
          isOpen={foldActionFlag}
          leastDestructiveRef={foldCancelRef}
          onClose={() => onHide('fold')}
          motionPreset='scale'
          isCentered
          size={"2xl"}
        >
            <AlertDialogOverlay>
              <AlertDialogContent>
                <AlertDialogHeader fontSize={'lg'} fontWeight={'bold'}>Fold Hand Confirm?</AlertDialogHeader>
                <AlertDialogBody>Are you Sure? You can't undo this action afterwards.</AlertDialogBody>
                <AlertDialogFooter>
                  <Button ref={foldCancelRef} onClick={() => onHide('fold')}>No</Button>
                  <Button colorScheme={'red'} ml={3} onClick={onSubmitFold}>Yes</Button>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialogOverlay>
        </AlertDialog>      
    

        <AlertDialog
          isOpen={allInActionFlag}
          leastDestructiveRef={allInCancelRef}
          onClose={() => onHide('allIn')}
          motionPreset='scale'
          isCentered
          size={"2xl"}
        >
            <AlertDialogOverlay>
              <AlertDialogContent>
                <AlertDialogHeader fontSize={'lg'} fontWeight={'bold'}>{`All In with Amount ${formatRupee(balanceAmount)}, Confirm?`}</AlertDialogHeader>
                <AlertDialogBody>Are you Sure?</AlertDialogBody>
                <AlertDialogFooter>
                  <Button ref={allInCancelRef} onClick={() => onHide('allIn')}>No</Button>
                  <Button colorScheme={'yellow'} ml={3} onClick={onSubmitAllIn}>Yes</Button>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialogOverlay>
        </AlertDialog>      
    


        </Container>
    );
  
}

const mapStateToProps = applySpec({
  userId: playerIdSelector,
  table: tableSelector,
  seats: seatsSelector,
  players: playersSelector,
  tableWager: foldBetValueSumSeatsSelector,
  cashierTransactions: cashierTransactionsSelector,
  playerBetsSum: playerBetsSumSelector,
  playerLastWin: playerLastWinSelector,
  playerLastBet: playerLastBetSelector
});
const mapDispatchToProps = {
  addMoney: playersActions.balance.add,
  removeMoney: playersActions.balance.remove,
  electDealer: adminActions.game.elect,
  cancelGame: adminActions.game.cancel,
  newGame: adminActions.game.new,
  foldHand: adminActions.hand.fold,
  checkHand: adminActions.hand.check,
  raiseHand: adminActions.hand.raise,
  betHand: adminActions.hand.bet,
  callHand: adminActions.hand.call,
};
export default connect(mapStateToProps, mapDispatchToProps)(PlayerPage);
