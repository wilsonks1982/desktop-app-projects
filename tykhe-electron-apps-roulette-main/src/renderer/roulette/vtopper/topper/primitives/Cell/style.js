import { css, keyframes } from '@emotion/css';
import styled from '@emotion/styled';
import { theme, } from '../../../tykhe/bootstrap';
import { COLORS, FONT, } from './constants';


import RedBg from "../../assets/images/Roulette_Numbers/red-button.png"
import BlackBg from "../../assets/images/Roulette_Numbers/black-button.png"
import GreenBg from "../../assets/images/Roulette_Numbers/green-button.png"

const { typography, } = theme;

export const flexCenter = css`
  justify-content: center;
  align-items: center;
`;

const fontStyles = css`
  font-family: ${typography.font}, sans-serif;
  font-style: normal;
  font-stretch: normal;
  line-height: normal;
  letter-spacing: normal;
  font-weight: bold;
  font-size: ${FONT.SIZE};
`;

export const redCellClassName = css`
  color: ${COLORS.FG_RED};
  align-self: self-end;
  background-image: url(${RedBg});
  background-repeat: no-repeat;
  background-size: contain;
  background-position: center;

  :hover {
    background: ${COLORS.BG_RED};
  }



`;

export const blackCellClassName = css`
  color: ${COLORS.FG_BLACK};
  align-self: self-start;
  background-image: url(${BlackBg});
  background-repeat: no-repeat;
  background-size: contain;
  background-position: center;

  :hover {
    background: ${COLORS.BG_BLACK};
  }

`;

export const greenCellClassName = css`
  color: ${COLORS.FG_GREEN};
  background-image: url(${GreenBg});
  background-repeat: no-repeat;
  background-size: contain;
  background-position: center;

  :hover {
    background: ${COLORS.BG_GREEN};
  }
`;

export const activeClassName = css`
  color: ${COLORS.FG_HOVER};
`;

export const disabledClassName = css`
  pointer-events: none;
`;

export const Container = styled.div`
  font-family: ${typography.font}, sans-serif;
  font-style: normal;
  font-stretch: normal;
  line-height: normal;
  letter-spacing: normal;
  font-weight: bold;
  font-size: ${FONT.SIZE};
  display: flex;
  justify-content: center;
  align-items: center;
  text-align: center;
  white-space: nowrap;
  padding: 4px;
  cursor: pointer;
  user-select: none;
  flex-shrink: 0;

  :hover {
    color: ${COLORS.FG_HOVER};
  }
`;
