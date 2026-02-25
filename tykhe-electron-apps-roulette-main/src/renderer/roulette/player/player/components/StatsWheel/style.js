import { css, keyframes } from '@emotion/css';
import styled from '@emotion/styled';
import bowser from 'bowser';

import { theme, } from '../../../tykhe/bootstrap';
import { hex2rgba } from '../../../tykhe/utils';

const { palette, } = theme;

export const Container = styled.div`
  position: absolute;
  right: 0;
  top: 13%;
  
  flex: 1;
  height: 100%;
  display: flex;
  flex-flow: row nowrap;
  align-items: center;
  padding: 4px 3%;
  background-color: ${hex2rgba("#9d2837", 0.1)}
`;

export const mobileContainerClassName = css`
  @media all and (orientation: landscape) {
    width: 50%;
  }
`;

export const WheelContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex: auto;
  height: 100%;
`;

export const HotNumbers = styled.div`
  height: 100%;
  margin-right: 4px;
`;

export const ColdNumbers = styled.div`
  height: 100%;
  margin-left: 4px;
`;

export const indicator = css`
  transition: 0.27s;
  fill: red;
  transform: scaleY(1);
  transform-origin: ${bowser.msedge ? 'bottom center' : 'center'};
`;

export const text = css`
  font-size: 13px;
  font-weight: 600;
  text-align: center;
  font-family: 'Roboto', sans-serif;
  fill: #fea;
`;

export const count = css`
  font-size: 14px;
  font-weight: 600;
  text-align: center;
  font-family: 'Roboto', sans-serif;
  fill: #f00;
`;

export const times = css`
  font-size: 7px;
  font-weight: 600;
  text-align: center;
  font-family: 'Roboto', sans-serif;
  fill: #f00;
`;

export const box = css`
  fill: ${palette.primary};
`;

export const border = css`
  fill: #546077;
  opacity: 0.2;
`;

export const idleWheel = css`
  transform: rotateX(40deg);

  :after {
    content: '';
    position: absolute;
    width: 90%;
    height: 90%;
    top: 5%;
    left: 5%;
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.54);
    border-radius: 50%;
    z-index: -1;
  }
`;

export const Wheel = styled.div`
  position: relative;
  border-radius: 50%;
  transition: 0.27s;
  transform: rotateX(0deg);
`;

export const desktopWheelClassName = css`
  width: 100%;
  height: 100%;
`;

export const redSection = css`
  font-size: 13px;
  font-weight: 600;
  text-align: center;
  font-family: 'Roboto', sans-serif;
  fill: #db4054;

  &.active,
  :hover {
      fill: #9d2837;
    font-size: 13px;
    font-weight: 600;
    text-align: center;
    font-family: 'Roboto', sans-serif;
      fill: #dbdbdb;
  }
`;

export const blackSection = css`
  font-size: 13px;
  font-weight: 600;
  text-align: center;
  font-family: 'Roboto', sans-serif;
  

  &.active,
  :hover {
      fill: #546077;
  }
`;

export const greenSection = css`
  fill: #427835;

  &.active,
  :hover {
      fill: #427835;
    font-size: 13px;
    font-weight: 600;
    text-align: center;
    font-family: 'Roboto', sans-serif;
  }
`;

export const section = css`
  transform-origin: ${bowser.msedge ? 'bottom center' : 'center'};

  &.active,
  :hover {
      fill: #546077;
      opacity: 0.2;
      opacity: 1;
  }
`;

export const Counter = styled('div')`
  position: absolute;
  top: 0;
  bottom: 0;
  margin: auto;
  left: 0;
  right: 0;
  color: #ffffff;
  text-align: center;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  font-family: 'Roboto', sans-serif;
  font-weight: 400;

  > p {
    margin: 0;
    padding: 0;
  }
`;

export const Count = styled('p')`
  font-size: 14px;
`;

export const Times = styled('p')`
  font-size: 7px;
`;
