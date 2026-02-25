import { css, keyframes } from '@emotion/css';
import styled from '@emotion/styled';

import { theme, } from '../../../../../tykhe/bootstrap';

export const HEADER_HEIGHT = 30;
const LAST_ROUNDS_MARGIN = 4;

const { palette, } = theme;

export const Container = styled.div`
  position: relative;
  overflow: auto;
  width: 100%;
  height: 100%;
`;

export const StatsContainer = styled.div`
  width: 100%;
  position: relative;
  display: flex;
  flex-flow: column nowrap;
  justify-content: center;
  align-items: center;

  @media all and (orientation: landscape) {
    flex-flow: row wrap;
  }
`;

export const WheelContainer = styled.div`
  flex: 1;
  height: 50%;
  display: flex;
  flex-flow: row nowrap;
  padding: 16px;

  @media all and (orientation: landscape) {
    width: 50%;
    height: 100%;
  }
`;

export const WheelWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex: auto;
  height: 100%;
`;

export const HotNumbers = styled.div`
  height: 100%;
  margin-right: 16px;
`;

export const ColdNumbers = styled.div`
  height: 100%;
  margin-left: 16px;
`;

export const statsTable = css`
  flex: 1;
  height: 50%;
  justify-content: center;
  padding-top: 0;

  @media all and (orientation: landscape) {
    width: 50%;
    height: 100%;
  }
`;

export const RoundsContainer = styled.div`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  background: ${palette.primary};
  margin: 4px 0;
  height: ${HEADER_HEIGHT}px;
`;

export const toggleRoundsIconClassName = css`
  cursor: pointer;
  margin-left: 4px;

  @media all and (orientation: portrait) {
    position: absolute;
    right: 10px;
    top: 0;
    bottom: 0;
    margin: auto;
  }
`;

export const LastSpinsContainer = styled.div`
  position: relative;
  overflow: hidden;
  width: 100%;
  height: 0;
  transition: height 0.27s;
`;

export const lastSpinsExpandedClassName = css`
  height: calc(100% - ${HEADER_HEIGHT + LAST_ROUNDS_MARGIN * 2}px);
`;
