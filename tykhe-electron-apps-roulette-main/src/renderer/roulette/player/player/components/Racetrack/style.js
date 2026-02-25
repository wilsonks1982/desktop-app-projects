import { css, keyframes } from '@emotion/css';
import styled from '@emotion/styled';
import { hex2rgba, } from '../../../tykhe/utils';
import { theme, } from '../../../tykhe/bootstrap';

const { palette, typography} = theme;

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  flex-wrap: nowrap;
  width: 100%;
  ${'' /* height: 100%; */}
  align-items: center;
  position: relative;
`;

export const mobileContainerClassName = css`
  @media all and (orientation: portrait) {
    flex-direction: row;
  }
`;

export const StyledRacetrack = styled.svg`
  width: 100%;
  display: flex;
  flex-shrink: 0;
  flex: 2;
  g {
    cursor: pointer;
  }
`;

export const mobileRacetrack = css`
  height: 100%;
`;

export const idleClassName = css`
  cursor: initial;
  opacity: 0.4;

  svg {
    g {
      cursor: initial;
    }
  }
`;

export const dlGreen = css`
  fill: #384c33;
  stroke-miterlimit: 10;
`;

export const dlText = css`
  fill: #dbdbdb;
`;

export const dlRed = css`
  fill: #9d2837;
  stroke-miterlimit: 10;
`;

export const dlBlack = css`
  fill: #11142a;
`;

export const dlBets = css`
  fill: #fff;
  opacity: 0;
`;

export const dlChips = css`
  display: none;
  fill: #fff;
  stroke: #6e89db;
  stroke-width: 2;
  stroke-miterlimit: 10;
`;

export const dlStroke = css`
  fill: none;
  stroke: #25274a;
  stroke-width: 1.5;
`;

// export const highlight = css`
//   .${dlRed} {
//     fill: #773e50;
//   }
//   .${dlBlack} {
//     fill: #686980;
//   }
//   .${dlGreen} {
//     fill: #5c665a;
//   }
//   .${dlBets} {
//     opacity: 0.15;
//   }
// `;

export const highlight = css({
  [`.${dlRed}`]: {
    fill: "#773e50"
  },
  [`.${dlBlack}`]: {
    fill: "#686980"
  },
  [`.${dlGreen}`]: {
    fill: "#5c665a"
  },
  [`.${dlBets}`]: {
    opacity: 0.15
  }
});

export const SectorChipsContainer = styled.g`
  pointer-events: none;
`;

export const Wrapper = styled.div`
  display: flex;
  flex: 1.5;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  color: ${palette.foreground};
  font-size: 24px;
`;

export const mobileClassName = css`
  @media all and (orientation: portrait) {
    position: absolute;
    right: 0;
  }
`;

const cellCommonStyles = css`
  content: '';
  display: block;
  position: absolute;
`;

export const Cell = styled.div`
  position: relative;
  border-radius: 2px;
  box-sizing: border-box;
  min-height: 32px;
  min-width: 32px;
  vertical-align: middle;
  display: flex;
  justify-content: center;
  align-items: center;
  border-left: none;
  border-right: none;

  &:after {
    ${cellCommonStyles};

    @media all and (orientation: portrait) {
      height: 1px;
      border-bottom: 1px solid #222548;
      width: 80%;
      bottom: 0;
      left: 10%;
    }

    @media all and (orientation: landscape) {
      height: 80%;
      width: 1px;
      border-right: 1px solid #222548;
      right: 0;
      top: 10%;
    }
  }

  &:before {
    ${cellCommonStyles};

    @media all and (orientation: portrait) {
      height: 1px;
      border-top: 1px solid #222548;
      width: 80%;
      top: 10%;
    }

    @media all and (orientation: landscape) {
      height: 80%;
      width: 1px;
      border-left: 1px solid #222548;
      left: 0;
      top: 10%;
    }
  }
`;

export const Row = styled.div`
  flex-direction: column-reverse;
  display: flex;

  margin: 20px;

  @media all and (orientation: landscape) {
    flex-direction: row;
  }

  &:last-of-type {
    border: 1px solid #222548;
    border-radius: 2px;
    background: ${hex2rgba(palette.background, 0.8)};
    min-height: 32px;
  }
`;

export const desktopClassName = css`
  flex-flow: column nowrap;
  justify-content: space-evenly;
  font-family: ${typography.font}, sans-serif;
  font-style: normal;
  font-weight: 700;

  ${Row} {
    flex-flow: row nowrap;

    &:first-of-type {
      height: 14px;
      margin: 6px 0;
    }
  }
`;

export const buttonClassName = css`
  color: ${palette.foreground};
  background-color: ${palette.background};

  border-radius: 0;
  min-width: 112px;
  min-height: 52px;
  font-size: 24px;
  font-family: ${typography.font}, sans-serif;
  font-style: normal;
  font-weight: 700;

  span {
    overflow: visible;
    max-width: 100%;
  }
`;
export const neighboursClassName = css`
  color: ${palette.foreground};
  background-color: ${hex2rgba(palette.background, .5)};
  border-radius: 0;
  min-width: 52px;
  min-height: 52px;
  font-size: 24px;
  font-family: ${typography.font}, sans-serif;
  font-style: normal;
  font-weight: 700;

  span {
    overflow: visible;
    max-width: 100%;
  }
`;
