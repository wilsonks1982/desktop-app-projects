import gsap from 'gsap';
import React, { useLayoutEffect } from 'react'
import { useEffect } from 'react';
import { useRef } from 'react';
import { useSelector } from 'react-redux';
import { Card } from '../../../../primitives';
import { CardArea, CardDiv, Container, HeaderImg } from './style'


function SideBarBahar() {
  const headerRef = useRef(null);
  const cardAreaRef = useRef(null);
  const itemsRef = useRef([]); //Array changes over the time

  const { 'Bahar': { cards: baharCards = [] } } = useSelector((state) => state.cards)
  const { gameResults: { WinningHand } = {} } = useSelector((state) => state.game)



  const cardItems = baharCards.map(
    (card, index) =>
      <CardDiv ref={el => itemsRef.current[index] = el}  left={index * 45 + "px"}>
        <Card name={card.CardName} width={180} height={280} />
      </CardDiv>
  );

  //WinningHand is Andar ??, give a bouncy effect to the container
  useLayoutEffect(() => {
    if (WinningHand == 'Bahar') {
      gsap.to(cardAreaRef.current,{y: -20,scale: 1.03, ease: 'bounce',duration: 2,delay: 2, repeat: 1})
    }
  }, WinningHand)

  //A new card delivered ?? give a transition effect to the card
  useLayoutEffect(() => {
    if(baharCards.length > 0) {
      const newCardEl = itemsRef.current[itemsRef.current.length - 1];
      if(newCardEl) {
        gsap.from(newCardEl, {left: 550, top: 250, scale: 2, duration: 1, delay: 1, ease: "power4.inOut"})               
      }
    }else {
      itemsRef.current = []
    }
  }, [baharCards])


  return (
    <Container ref={cardAreaRef}>
      <HeaderImg ref={headerRef} />

      <CardArea>
        {cardItems}
      </CardArea>
    </Container>
  )
}

export default SideBarBahar
