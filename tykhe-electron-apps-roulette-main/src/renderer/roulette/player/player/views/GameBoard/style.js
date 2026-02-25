import { css, keyframes } from '@emotion/css';
import styled from '@emotion/styled';
import { SIZES, } from '../../../tykhe/constants/es';
import { hex2rgba, } from '../../../tykhe/utils';

import { theme, } from '../../../tykhe/bootstrap';
import { ACTION_WIDTH, } from './actions/style';
import { HEADER_HEIGHT, } from './sections/style';
import { SIZES as PreviousSpinsStackSIZES, } from '../../components/PreviousSpinsStack/constants';

const { palette, } = theme;
const { APPBAR_LANDSCAPE_HEIGHT, APPBAR_PORTRAIT_HEIGHT, } = SIZES;
const MOBILE_GAME_BOARD_OPACITY = 0.8;

export const Container = styled.div`
  height: 90%;
  width: 100%;
  position: relative;
  top: 0;
  margin: auto auto;
  pointer-events: all;
  user-select: none;
  background: transparent;
  transform: translateY(0);
  transition: transform 0.13s linear;
  flex-flow: row nowrap;
  background-color: ${hex2rgba("#9d2837", 0.1)}

`;

export const desktopContainer = css`
  display: flex;
  align-items: flex-end;
`;

export const hiddenContainerClassName = css`
  transform: translateY(calc(100% - ${HEADER_HEIGHT}px));
`;

export const mobileContainer = css`
  height: 100%;
  top: 0;

  @media all and (orientation: portrait) {
    padding-top: ${APPBAR_PORTRAIT_HEIGHT}px;
  }
`;

export const pybClassName = css`
  @media all and (orientation: landscape) {
    padding-top: ${APPBAR_LANDSCAPE_HEIGHT}px;
  }
`;

export const nmbClassName = css`
  height: var(--gameBoardHeight) %;
  @media (orientation: portrait) {
    padding-top: 0;
  }
`;

export const pybMaskClassName = css`
  background: ${hex2rgba(palette.primary, 0.7)};
`;

export const mobileBetGridClassName = css`
  position: relative;
  opacity: ${MOBILE_GAME_BOARD_OPACITY};
  transition: transform 0.13s, width 0.13s, height 0.13s, opacity 0.12s, font-weight 0.001s ease 0s;
  font-weight: 400;
  transform: translateX(0);
  z-index: 1;

  @media all and (orientation: landscape) {
    position: absolute;
    font-weight: 500;
    width: 95%;
    height: 95%;
  }
`;

export const miniBetGrid = css`
  width: 33%;
  height: 33%;
  opacity: ${MOBILE_GAME_BOARD_OPACITY};
  transform: translateX(calc(-100% - ${ACTION_WIDTH}px));
  font-weight: 600;

  :active {
    height: 20%;
    opacity: 0.4;
  }
`;

export const hiddenBetGrid = css`
  width: 0;
  height: 0;
  opacity: 0;
  font-weight: 600;
  pointer-events: none;
`;

export const racetrackClassName = css`
  width: 70%;
  height: 90%;
  position: absolute;
  opacity: 0;
  transform: translateX(150%);
  transition: transform 0.13s linear, opacity 0.13s linear;
  pointer-events: all;
`;

export const showRacetrack = css`
  transform: translateX(0);
  opacity: ${MOBILE_GAME_BOARD_OPACITY};

  @media all and (orientation: landscape) {
    padding: 16px;
    position: relative;
    width: 85%;
    height: 100%;
    margin-left: auto;
  }
`;

export const miniPortraitGrid = css`
  position: absolute;
  opacity: 0;
  display: inline-block;
  max-width: 15%;
  height: 60%;
  transition: transform 0.13s linear, opacity 0.13s linear, height 0.13s linear;
  transform: translateX(calc(-100% - 16px)) scale(1);
  left: 16px;
`;

export const visibleMiniPortraitGrid = css`
  transform: translateX(0) scale(1);
  opacity: ${MOBILE_GAME_BOARD_OPACITY};

  :active {
    transform: translateX(0) scale(0.7);
    opacity: 0.4;
  }
`;

export const MiniLandscapeGridContainer = styled.div`
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  flex-flow: column nowrap;
  justify-content: flex-end;
  transform: translateY(100%);
  opacity: 0;
  transition: transform 0.13s linear, opacity 0.13s linear;
`;

export const visibleMiniLandscapeGridContainer = css`
  position: relative;
  transform: translateY(0);
  opacity: 1;
`;

export const miniLandscapeGrid = css`
  width: 90%;
  max-height: calc(100% - ${PreviousSpinsStackSIZES.MOBILE_PORTRAIT + 4}px);
  height: auto;
  margin: 0 auto;
  transition: width 0.13s linear;
`;

export const miniLandscapeGridUncover = css`
  width: calc(100% - ${ACTION_WIDTH * 2}px);
`;

export const previousSpinsStack = css`
  position: relative;
`;

export const StatisticsContainer = styled.div`
  width: 100%;
  flex: auto;
  position: relative;
`;

export const previousSpinsActionClassName = css`
  margin: 16px 0;
  @media all and (orientation: landscape) {
    display: none; /* muahahah 😈 */
  }
`;

export const mobileLandscapePreviousSpinsAction = css`
  position: absolute;
  right: -${ACTION_WIDTH}px;
  top: 0;
  transition: height 0.13s;
`;

export const uncoverVideoClassName = css`
  transform: translateX(0);
  transition: transform 0.13s;
  @media all and (orientation: portrait) {
    position: absolute;
    top: 100%;
  }
`;

export const stickyUncoverAction = css`
  @media all and (orientation: portrait) {
    transform: translateX(-100%);
  }
`;

export const leftSectionUncover = css`
  @media all and (orientation: portrait) {
    transform: translate(-100%, 0);
    :last-of-type {
      transform: translate(100%, 0);
    }
  }
`;
export const rightSectionUncover = css`
  @media all and (orientation: portrait) {
    transform: translate(100%, 0);
  }
`;

export const gridScaleClassName = css`
  flex: 2.5;
  height: 130%;
  /* Limit flex-grow to fix firefox issue */
  max-width: 60%;
`;

export const racetrackScaleClassName = css`
  flex: 1.5;
  height: 120%;
`;

export const scaledLeftSectionClassName = css`
  flex: 1;
`;

export const scaledRightSectionClassName = css`
  flex: 1;
  height: 200%;
`;
