import { css, keyframes } from "@emotion/css";
import styled from "@emotion/styled";
import { SIZES } from "../../../constants/es";
import { theme } from "../../theme";
const { palette } = theme;


/* ANIMATIONS */
const blinkAnimation = keyframes`
  from,to {
    opacity: 1;
  }
  50% {
    opacity: .5;
  }
`
const myBetsColorAnimation = keyframes`
  from,to {
    color: ${palette.foreground}
  }
  50% {
    color: ${palette.accent}
  }
`
/* CSS CLASSES */
export const LimitsIconClass = css`
  transition-duration:0.5s;
  transform-origin:center;
  margin-left:5px;
`
export const Rotate = css`
  transform: rotate(180deg);
`

export const LastBetsClassName = css`
  animation-name: ${blinkAnimation};
  animation-duration:1s;
  animation-iteration-count:infinite;
  animation-timing-function:ease-in-out;

`
export const mobileMyBetsClassName = css`
  user-select:none;
  @media all and (orientation:portrait){
    position:absolute;
    top: ${SIZES.APPBAR_PORTRAIT_HEIGHT + 4};
  }
`
export const highlightedMyBetsClassName = css`
  & svg{
    animation-name: ${myBetsColorAnimation};
    animation-duration:1s;
    animation-iteration-count:infinite;
    animation-timing-function:ease-in-out;
  }
`
export const iconWithBadgeClassName = css`
  position:relative;
  &:after{
    content:'';
    position:absolute;
    top:-3px;
    right:-3px;
    width:10px;
    height:10px;
    border-radius:50%;
    background-color: ${palette.highlight};
`

/* COMPONENTS */
export const Status       = styled.div``
export const RoundDisplay = styled.span``
export const ProgressBar  = styled.span`
  position:absolute;
  left:0;
  top:0;
  height:100%;
  width:100%;
  transition:width 1s linear,background 1s linear;
`
export const Track        = styled.span`
  position:absolute;
  height:1px;
  width:100%;
  left:0;
  bottom:-1px;
  background:#546089;
`
