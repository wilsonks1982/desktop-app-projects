import React, { useEffect, useState, useRef } from 'react'
import Draggable from 'react-draggable';
import Card from '../Card'
import { Back } from '../Card/clubs/style'
import { BorderElement } from '../Seat/style';


const ReactDraggableComponent = (props) => {
  const {width, height, left, top} = props

  const [position, setPosition] = useState({x: 0, y: 0})

  const handleStop = () => {
    setPosition({x: 0, y: 0})
  }

  return (
    <Draggable
      axis="y"
      defaultPosition={{x: 0, y: 0}}
      position={position}
      grid={[25, 25]}
      scale={1}
      // onStart={this.handleStart}
      // onDrag={this.handleDrag}
      onStop={() => handleStop()}
    >
      <Back  width={`${width + 9}px`} height={`${height}px`} left={`${left - 5}px`} top={`${top}px`} />
    </Draggable>
  )
} 

function DraggableCard(props) {

  const {name = "xx", width, height, left , top, gameStatus, winningCards } = props

  const gameOver = gameStatus.toUpperCase().includes("WIN-") || gameStatus.toUpperCase().includes("LOST-")

  return (
      <React.Fragment>
            <Card name={name} width={`${width}px`} height={`${height}px`} left={`${left}px`} top={`${top}px`}/>
            {(winningCards.length > 0) && (winningCards.includes(name)) && 
              <BorderElement width={`${width}px`} height={`${height}px`} left={`${left}px`} top={`${top}px`}/>
            }
            {!gameOver ? <ReactDraggableComponent width={width} height={height} left={left} top={top} /> : null}
      </React.Fragment>
  )

}

export default DraggableCard