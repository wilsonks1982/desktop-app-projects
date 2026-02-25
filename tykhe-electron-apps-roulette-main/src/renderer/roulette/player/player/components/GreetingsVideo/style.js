import { css, keyframes } from '@emotion/css';
import styled from '@emotion/styled';
import { theme, } from '../../../tykhe/bootstrap';

import { fadeInAnimation, } from '../../styles';

export const FADEOUT_DURATION = 1;

const { palette, } = theme;

export const MobilePortraitBackground = styled.div`
  display: none;
  @media all and (orientation: portrait) {
    display: block;
    background-color: var(--background-color, ${palette.primary});
    width: var(--innerWidth, 100%);
    height: var(--innerHeight, 100%);
    z-index: 2;
  }
`;

export const StyledContainer = styled.div`
  background-color: var(--background-color, ${palette.primary});
  width: var(--innerWidth, 100%);
  height: var(--innerHeight, 100%);
  z-index: 2;

  @media all and (orientation: landscape) {
    position: absolute;
    top: 0;
  }
`;

export const mobileStyledContainerClassName = css`
  @media all and (orientation: portrait) {
    height: 100%;

    > video {
      object-fit: cover !important;
    }
  }
`;

export const StyledVideo = styled.video`
  width: 100%;
  height: 100%;
`;

export const fadeOutClassName = css`
  animation: ${fadeInAnimation} ${FADEOUT_DURATION}s ease-in reverse;
`;

export const mobileGameVideoClassName = css`
  [data-e2e='game-video'] {
    z-index: 3;
  }
`;
