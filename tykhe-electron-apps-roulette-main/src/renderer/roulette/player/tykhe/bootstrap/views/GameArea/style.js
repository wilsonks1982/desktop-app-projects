import { css } from "@emotion/react";
import styled from "@emotion/styled";
import { SIZES } from "../../../constants/es";

import bgImage from '../../assets/images/GameBackground.png'
import { hex2rgba } from "../../../utils";
// import bgImage from '../../assets/images/Baground.png'


export const Container = styled.div`
    position:relative;
    overflow:hidden;
    width:100%;
    height:100%;
    display:flex;
    flex-direction:column;
`

export const Main = styled.main`
    display:flex;
    flex:1;
    position:relative;
    height:100%;
    pointer-events:none;
    overflow:hidden;
`

export const mainMobileClassName = css`
    padding-top: ${SIZES.APPBAR_PORTRAIT_HEIGHT}px;
    overflow-y:hidden;

    @media all and (orientation:landscape){
        padding-top: ${SIZES.APPBAR_LANDSCAPE_HEIGHT}px;
    }
`

export const Overlay = styled.div`
    position:absolute;
    top:0;
    left:0;
    right:0;
    bottom:0;
    z-index:1000;
`
export const VBoxContainer = styled.div`
    display: flex;
    flex-flow: column nowrap;
    width: 100%;
    height: 100%;
    position:relative;
    overflow:hidden;

    background-image: url(${bgImage});
    background-repeat: no-repeat;
    background-size: cover;
    background-position: top;
     
`


export const HBoxTouchArea = styled.div`
    position: relative;
    bottom: 0%;
    height: 62%;
`

export const HBoxDisplayArea = styled.div`
    position: relative;
    top: 0;
    height: 32%;
    background-color: ${hex2rgba("#9d2837", 0.2)}

`

export const HBox10 = styled.div`
    position: absolute;
    bottom: 0;
    height: 10%;

    display:flex;
    flex-direction: row;
    justify-content: space-around;
`
export const VBoxSpaceAround = styled.div`    
    display:flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    
    height: 100%;
    position:relative;
    overflow:hidden;
    background-color: ${hex2rgba("#9d2837", 0.1)}

`
export const HBox33 = styled.div`
    width: 33%;
    
    display:flex;
    flex-direction: row;
    justify-content: space-around;
`
export const HBox15 = styled.div`
    width: 15%;
    
    display:flex;
    flex-direction: row;
    justify-content: space-around;
`
export const HBox70 = styled.div`
    width: 70%;
    
    display:flex;
    flex-direction: row;
    justify-content: space-around;
`

export const HBox100 = styled.div`
    height: 100px;
    width: 100%;
    position: relative;

    display:flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;
    gap: 5%;
    background-color: ${hex2rgba("#9d2837", 0.2)}

`


export const HBoxB100 = styled.div`
    height: 50px;
    width: 40%;
    position: relative;

    display:flex;
    flex-direction: row;
    justify-content: space-around;
`


export const RaceTrackContainer = styled.div`
    position: absolute;
    height: 80%;
    width: 52%;
    top: -2%;
    right: 0;
    left: 0;
    margin: 0 auto;

`

export const StatsWheelContainer = styled.div`
    position: absolute;
    height: 20%;
    width : 26%;
    top: 0;
    left: 0;


`

export const StatsTableContainer = styled.div`
    height: 0%;
    width: 23%;
    position: absolute;
    top: 40%;
    left: 1%;

`