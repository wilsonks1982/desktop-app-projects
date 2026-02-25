import { css, keyframes } from '@emotion/css';
import styled from '@emotion/styled';

import { fadeInAnimation, } from '../../styles';

const TRANSITION_TIME = 0.27;

export const Container = styled.div`
  background: transparent;
  display: flex;
  flex-flow: column nowrap;
  white-space: nowrap;
  justify-content: center;
  align-items: center;
  align-content: center;
  justify-content: flex-start;
  box-sizing: border-box;
  overflow: hidden;
`;

export const desktopClassName = css`
  width: 100%;
  height: 100%
`;

export const cellClassName = css`
  animation: ${fadeInAnimation} ${TRANSITION_TIME}s ease-in;
`;
