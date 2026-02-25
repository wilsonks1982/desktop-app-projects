import gsap from 'gsap';
import { isNil, last } from 'ramda';
import React, { useEffect, useRef } from 'react'
import { useSelector } from 'react-redux';
import { Card } from '../../../../primitives';
import { Container, JokerCard, JokerImg } from './style'



function SideBarJoker() {
  const jokerRef = useRef(null)
  const {'Joker': {cards: jokerCards = []}} = useSelector((state) => state.cards);
  const jokerCard = last(jokerCards)

  useEffect(() => {
    if(!isNil(jokerCard)) {
      // gsap.from(jokerRef.current, {left: 1050, top: 350, scale: 2, duration: 1, delay: 1, zIndex: 1000, ease: "power4.inOut"})  
    } 
  }, [jokerCard])
  

  return (
    <Container>
        <JokerImg />

                
        <JokerCard ref={jokerRef}>
          {!isNil(jokerCard) 
           && (
              <Card 
                name={jokerCard.CardName} 
                value={jokerCard.CardValue} 
                width={300} 
                height={350} 
                style={{ zIndex: -1, }}
              />
           )
          }
        </JokerCard>
    </Container>
  )
}

export default SideBarJoker
