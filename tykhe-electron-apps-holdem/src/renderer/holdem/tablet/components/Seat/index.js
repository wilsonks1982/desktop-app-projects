import React, { useRef, useState, useLayoutEffect, useEffect } from "react";
import { formatRupee } from "../../utils/functions/formatRupee";
import Card from "../Card";
import gsap, {Power1} from "gsap";

import DraggableCard from "../DraggableCard";
import { 
    Balance,
    BalanceAmount,
    BalanceMirror,
    BigBet,
    BigBetMirror,
    Card1,
    Card2,
    CurrentBet,
    CurrentBetContainer,
    CurrentBetContainerMirror,
    Dealer,
    DealerMirror,
    GameId,
    GameIdStr,
    Hint,
    HintStr,
    SmallBet,
    SmallBetMirror,
    Status,
    StatusMirror,
    StatusStr,
    TotalBet,
    TotalBetStr,
    Turn,
    TurnMirror,
    CurrentBetAmount,
    LastBet,
    LastWin,
    RoundBet,
    TurnTimerArea,
    BorderElement,
  } from "./style";
import VideoPlayer from "../VideoPlayer/VideoPlayer";
import { Text } from "@chakra-ui/react";
import { useDispatch, useSelector } from "react-redux";
import soundActions from "../../store/actions/sound";
import { tableSelector } from "../../store/selectors";

// function numberWithCommas(x) {
//   return `₹` + x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
// }  

function numberWithCommas(x) {
  return x.toLocaleString('en-IN', {
    maximumFractionDigits: 0,
    style: 'currency',
    currency: 'INR'
  })

}

function Seat({
  gameCards = [],
  seat = {id: -1},
  isTurn = false,
  gameStatus = "ready",
  isDealer = false,
  cards = ["xx", "xx"],
  bets = [0, 0, 0, 0],
  actions = [false, false, false, false, false],
  balance = 0,
  isRight = false,
  isSmallBet = false,
  isBigBet = false,
  hint = "",
  gameId = -1,
  totalBet = -1,
  playerBetsSum = 0,
  playerLastBet = 0,
  playerLastWin = 0,
}) {

  const dispatch = useDispatch()
  const table    = useSelector(tableSelector)
  const balanceRef = useRef(null)
  const [prevbalance, setPrevBalance] = useState(0)
  const {winners = []} = useSelector(tableSelector)
  const winnerObj = winners.length > 0 ? winners.findIndex((x) => x.id == seat.id) != -1 
                    ? winners[winners.findIndex((x) => x.id == seat.id)] 
                      : {} 
                    : {}
  const {hand = "", id = -1, cards: winningCards = [] , winAmount = 0} = winnerObj
  const {pokerVariant = 'Texas', betLimit = 'No Limit'} = table.configData || {}

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      if(balanceRef.current && (prevbalance != balance)) {
        gsap.to(balanceRef.current,  {
          textContent: balance,
          duration: 1,
          ease: Power1.easeIn,
          snap: { textContent: 1 },
          onStart:function(){
            this.targets()[0].textContent = prevbalance
          },
          stagger: {
            each: 1.0,
            onUpdate: function() {
              this.targets()[0].innerHTML = numberWithCommas(Math.min(Math.ceil(this.targets()[0].textContent)));
            },
          }
        });
        setPrevBalance(balance);
      }
    }, balanceRef)

    return () => ctx.revert()
  }, [balance])

  useEffect(() => {
    if(cards.length > 0) {
      dispatch(soundActions.play.card())
    }
  }, [cards.length])

  const {
    REACT_APP_API_ORIGIN = `http://${window.location.host}`
  } = window

  return (
    <React.Fragment>
      {isDealer ? <Dealer /> : null}
      {isSmallBet ? <SmallBet /> : null}
      {isBigBet ? <BigBet /> : null}

      {gameCards[0] ?
        <> 
          { winningCards.length > 0 && 
            winningCards.includes(gameCards[0]) ?
            <Card name={gameCards[0]} width={`${1.4*130}px`} height={`${1.4*190}px`}  left={`${0*1.42*130 + 500}px`} top={"300px"}/>
            :<Card name={gameCards[0]} width={`${1.4*130}px`} height={`${1.4*190}px`}  left={`${0*1.42*130 + 500}px`} top={"320px"}/>
          }
          {winningCards.length > 0 && winningCards.includes(gameCards[0]) && <BorderElement width={`${1.4*130}px`} height={`${1.4*190}px`}  left={`${0*1.42*130 + 500}px`} top={"300px"}/>}
        </> 
        : null
      }
      {gameCards[1] ?
        <> 
          { winningCards.length > 0 && 
            winningCards.includes(gameCards[1]) ?
            <Card name={gameCards[1]} width={`${1.4*130}px`} height={`${1.4*190}px`}  left={`${1*1.42*130 + 500}px`} top={"300px"}/>
            :<Card name={gameCards[1]} width={`${1.4*130}px`} height={`${1.4*190}px`}  left={`${1*1.42*130 + 500}px`} top={"320px"}/>
          }
          {winningCards.length > 0 && 
              winningCards.includes(gameCards[1]) && 
              <BorderElement width={`${1.4*130}px`} height={`${1.4*190}px`}  left={`${1*1.42*130 + 500}px`} top={"300px"}/>} 
        </>
        : null}
      {gameCards[2] ?
        <> 
          { winningCards.length > 0 && 
            winningCards.includes(gameCards[2]) ?
            <Card name={gameCards[2]} width={`${1.4*130}px`} height={`${1.4*190}px`}  left={`${2*1.42*130 + 500}px`} top={"300px"}/>
            :<Card name={gameCards[2]} width={`${1.4*130}px`} height={`${1.4*190}px`}  left={`${2*1.42*130 + 500}px`} top={"320px"}/>
          }
          {winningCards.length > 0 && 
              winningCards.includes(gameCards[2]) && 
              <BorderElement width={`${1.4*130}px`} height={`${1.4*190}px`}  left={`${2*1.42*130 + 500}px`} top={"300px"}/>} 
        </>
        : null}
      {gameCards[3] ? 
        <>
          { winningCards.length > 0 && 
            winningCards.includes(gameCards[3]) ?
            <Card name={gameCards[3]} width={`${1.4*130}px`} height={`${1.4*190}px`}  left={`${40 + 3*1.42*130 + 500}px`} top={"300px"}/>
            :<Card name={gameCards[3]} width={`${1.4*130}px`} height={`${1.4*190}px`}  left={`${40 + 3*1.42*130 + 500}px`} top={"320px"}/>
          }
          {winningCards.length > 0 && 
              winningCards.includes(gameCards[3]) && 
              <BorderElement width={`${1.4*130}px`} height={`${1.4*190}px`}  left={`${40 + 3*1.42*130 + 500}px`} top={"300px"}/>}
        </>
        : null}
      {gameCards[4] ? 
        <>
          { winningCards.length > 0 && 
            winningCards.includes(gameCards[4]) ?
            <Card name={gameCards[4]} width={`${1.4*130}px`} height={`${1.4*190}px`}  left={`${40 + 4*1.42*130 + 500}px`} top={"300px"}/>
            :<Card name={gameCards[4]} width={`${1.4*130}px`} height={`${1.4*190}px`}  left={`${40 + 4*1.42*130 + 500}px`} top={"320px"}/>
          }
          {winningCards.length > 0 && 
              winningCards.includes(gameCards[4]) && 
              <BorderElement width={`${1.4*130}px`} height={`${1.4*190}px`}  left={`${40 + 4*1.42*130 + 500}px`} top={"300px"}/>}
        </>
        : null} 
        
      {<Balance><Text
                      bgGradient={[
                        'linear(to-t, #BF953F, #FCF6BA, #B38728, #FBF5B7, #AA771C)',
                      ]}
                    bgClip='text'
                    ref={balanceRef}
                >{numberWithCommas(balance)}</Text></Balance>}
{/* 
      {isTurn && !gameStatus.toUpperCase().includes('WIN') ?  
        <TurnTimerArea top={"914px"} left={"-18px"} width={"300px"} height={"300px"}><VideoPlayer  url={`${REACT_APP_API_ORIGIN}/assets/videos/anims/PlayerTurnTimer.webm`} /></TurnTimerArea> : null
      } */}

      {pokerVariant == "Texas" ? 
      <>
        {cards ? cards.length > 0 ? <DraggableCard winningCards={winningCards} gameStatus={gameStatus} name={cards[0]} width={1.4*130} height={1.4*190} top={702} left={770}/> :null : null}
        {cards ? cards.length > 1 ? <DraggableCard winningCards={winningCards} gameStatus={gameStatus} name={cards[1]} width={1.4*130} height={1.4*190} top={702} left={770 + 1*1.42*130 }/> :null : null}
      </>
      ://pokerVariant == "Omaha"
      <>
        {cards ? cards.length > 0 ? <DraggableCard winningCards={winningCards} gameStatus={gameStatus} name={cards[0]} width={1.4*130} height={1.4*190} top={702} left={770 - 1*1.42*130}/> :null : null}
        {cards ? cards.length > 1 ? <DraggableCard winningCards={winningCards} gameStatus={gameStatus} name={cards[1]} width={1.4*130} height={1.4*190} top={702} left={770  }/> :null : null}
        {cards ? cards.length > 2 ? <DraggableCard winningCards={winningCards} gameStatus={gameStatus} name={cards[2]} width={1.4*130} height={1.4*190} top={702} left={770 + 1*1.42*130 }/> :null : null}
        {cards ? cards.length > 3 ? <DraggableCard winningCards={winningCards} gameStatus={gameStatus} name={cards[3]} width={1.4*130} height={1.4*190} top={702} left={770 + 2*1.42*130 }/> :null : null}
      </>
      }

      {bets[0] && <RoundBet><TotalBetStr>{`ROUND BET: ${formatRupee(bets[0])}`}</TotalBetStr></RoundBet>}
      {playerBetsSum > 0 && <TotalBet><TotalBetStr>{`TOTAL BET: ${formatRupee(playerBetsSum)}`}</TotalBetStr></TotalBet>}
      {playerLastWin > 0 && <LastWin><TotalBetStr>{`LAST WIN: ${formatRupee(playerLastWin)}`}</TotalBetStr></LastWin>}
      
      {/* {playerLastBet > 0 && <LastBet><TotalBetStr>{`LAST BET: ${formatRupee(playerLastBet)}`}</TotalBetStr></LastBet>} */}
      {/* {hint && <Hint> <HintStr  hint={hint.toUpperCase()}>{hint}</HintStr> </Hint>} */}
      {/* {<CurrentBet><CurrentBetAmount>{bets[0] ? formatRupee(bets[0]) : formatRupee(0)}</CurrentBetAmount></CurrentBet>} */}
      
    </React.Fragment>
  );
}

export default Seat;
