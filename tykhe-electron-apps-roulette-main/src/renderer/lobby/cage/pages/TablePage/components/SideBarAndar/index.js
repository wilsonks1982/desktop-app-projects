import gsap from 'gsap';
import React, { useLayoutEffect, useRef } from 'react'
import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { Card } from '../../../../primitives';
import { CardArea, CardDiv, Container, HeaderImg } from './style'

function SideBarAndar() {
  const containerRef = useRef(null)
  const itemsRef = useRef([]); //to store card items

  const {'Andar': {cards: andarCards = []}} = useSelector((state) => state.cards)
  const { gameResults: { WinningHand } = {} } = useSelector((state) => state.game)

  const cardItems = andarCards.map((card, index) => 
    <CardDiv left={index*45 + "px"} ref={el => itemsRef.current[index] = el}>
      <Card name={card.CardName} value={card.CardValue} x={"0px"} y={"0px"} width={180} height={280} />
    </CardDiv>
  );

  //WinningHand is Andar ??, give a bouncy effect to the container
  useLayoutEffect(() => {
    if(WinningHand == 'Andar') {
      gsap.to(containerRef.current, {y: -20,scale: 1.03, ease: 'bounce',duration: 2,delay: 2, repeat: 1})
    }
  }, WinningHand)

  //A new card delivered ?? give a transition effect to the card
  useLayoutEffect(() => {
    if(andarCards.length > 0) {
      const newCardEl = itemsRef.current[itemsRef.current.length - 1];
      if(newCardEl) {
        gsap.from(newCardEl, {left: 550, top: -250, scale: 2, duration: 1, delay: 1, ease: "power4.inOut"})  
      }
    } else {
      itemsRef.current = []
    }
  }, [andarCards])

  return (
    <Container ref={containerRef}>
        <HeaderImg />

        <CardArea>
          {cardItems}
        </CardArea>
    </Container>
  )
}

export default SideBarAndar
