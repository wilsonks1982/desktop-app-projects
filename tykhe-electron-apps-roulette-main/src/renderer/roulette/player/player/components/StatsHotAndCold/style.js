import { css, keyframes } from '@emotion/react';
import styled from '@emotion/styled';

import {
  PERCENT_BAR_HEIGHT,
  MOBILE_PORTRAIT_PERCENT_BAR_HEIGHT,
  MOBILE_LANDSCAPE_PERCENT_BAR_HEIGHT,
  MARGIN,
} from '../StatsTable/style';

export const Container = styled.div`
  width: 100%;
  height: 100%;
  position: relative;
  display: flex;
  flex-flow: column nowrap;
  justify-content: center;
`;

export const cellClassName = css`
  margin: ${MARGIN}px;
  width: ${PERCENT_BAR_HEIGHT}px !important;
  height: ${PERCENT_BAR_HEIGHT}px !important;
  padding: 2px;
`;

export const mobileCellClassName = css`
  width: ${MOBILE_PORTRAIT_PERCENT_BAR_HEIGHT}px !important;
  height: ${MOBILE_PORTRAIT_PERCENT_BAR_HEIGHT}px !important;

  @media all and (orientation: landscape) {
    width: ${MOBILE_LANDSCAPE_PERCENT_BAR_HEIGHT}px !important;
    height: ${MOBILE_LANDSCAPE_PERCENT_BAR_HEIGHT}px !important;
  }
`;
