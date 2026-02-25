import { css, keyframes } from '@emotion/css';
import styled from '@emotion/styled';

import { theme, } from '../../../tykhe/bootstrap';

const { palette, } = theme;

export const PERCENT_BAR_HEIGHT = 38;
export const MOBILE_PORTRAIT_PERCENT_BAR_HEIGHT = 26;
export const MOBILE_LANDSCAPE_PERCENT_BAR_HEIGHT = 22;
export const MARGIN = 2;

export const Container = styled.div`
  width: 100%;
  height: 100%;
  padding: 4px;
  position: relative;
  display: flex;
  flex-flow: column;
  justify-content: center;
`;
export const Row = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: ${MARGIN}px 0;
`;

export const PercentBarContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: ${PERCENT_BAR_HEIGHT}px;
  background: transparent;
  border: 1px solid rgba(255, 255, 255, 0.05);
  font-family: Roboto;
  font-size: 24px;
  font-weight: bold;
  font-style: normal;
  font-stretch: normal;
  line-height: normal;
  letter-spacing: normal;
  transition: width 0.27s linear;
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow: hidden;
  min-width: min-content;

  p {
    margin: 0 ${MARGIN}px;
  }
`;

export const flippedPercentBar = css`
  flex-flow: row-reverse;
`;

export const mobilePercentBar = css`
  height: ${MOBILE_PORTRAIT_PERCENT_BAR_HEIGHT}px;

  @media all and (orientation: landscape) {
    height: ${MOBILE_LANDSCAPE_PERCENT_BAR_HEIGHT}px;
  }
`;

export const PercentBarLabel = styled.p`
  margin: 0;
  padding: 0;
  color: ${palette.primaryContrast};
  fill: ${palette.primaryContrast};
`;

export const PercentBarValue = styled.p`
  margin: 0;
  padding: 0;
  color: ${palette.foreground};
  fill: ${palette.foreground};
`;

export const PercentSliderDiff = styled.span`
  background: #384c33;
  height: ${PERCENT_BAR_HEIGHT}px;
  border: 1px solid rgba(255, 255, 255, 0.05);
`;

export const mobilePercentSliderDiff = css`
  height: ${MOBILE_PORTRAIT_PERCENT_BAR_HEIGHT}px;

  @media all and (orientation: landscape) {
    height: ${MOBILE_LANDSCAPE_PERCENT_BAR_HEIGHT}px;
  }
`;

export const percentBarNoDiff = css`
  flex-grow: 1;
`;

export const winnerStyle = css`
  position: relative;
  :after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(255, 255, 255, 0.05);
  }
`;
