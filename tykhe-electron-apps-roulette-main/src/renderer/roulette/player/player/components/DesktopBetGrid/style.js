import { css, } from '@emotion/css';
import styled from '@emotion/styled';

export const Container = styled.div`
  position: relative;
  left: 5%;
  perspective: 1000px;
  width: 90%;
  height: 100%;
  opacity: 1;
  font-weight: 400;
  pointer-events: all;
`;

export const grid = css`
  width: 100%;
  height: 100%;
  display: inline-block;
  transition: transform 0.27s linear;
  transform-style: preserve-3d;
  transform: rotateX(0);
`;

export const StyledChip = styled.div`
  position: absolute;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;

  > div {
    width: 100%;
    height: 100%;
  }
`;

export const rotateX = css`
  transform: rotateX(30deg);
`;

export const gClassName = css`
  pointer-events: none;
`;

export const Dolly = styled.div`
  box-sizing: border-box;
  border-radius: 50%;
  border: 5px solid #ffb300;
  pointer-events: none;
  width: 100%;
  height: 100%;
  box-shadow: 0 0 5px #ffb300, 0 0 30px 5px #ffb300 inset;
`;

export const inactiveContainer = css`
  pointer-events: none;
`;

export const dlBets = css`
  cursor: pointer;
  opacity: 0;
`;
export const dlGreen = css`
  cursor: pointer;
  fill: #384c33;
  stroke: #25274a;
  stroke-miterlimit: 10;
`;
export const dlText = css`
  cursor: pointer;
  fill: #dbdbdb;
`;
export const dlRed = css`
  cursor: pointer;
  fill: #9d2837;
  stroke: #25274a;
  stroke-miterlimit: 10;
`;
export const dlBlack = css`
  cursor: pointer;
  fill: #11142a;
  stroke: #25274a;
  stroke-miterlimit: 10;
`;
export const dlSectorBlack = css`
  cursor: pointer;
  fill: #0f1526;
  stroke: #25274a;
  stroke-miterlimit: 10;
`;
export const dlSectorRed = css`
  cursor: pointer;
  fill: #9d2837;
  stroke: #25274a;
  stroke-miterlimit: 10;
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
//   .${dlSectorBlack} {
//     fill: #686980;
//   }
//   .${dlSectorRed} {
//     fill: #773e50;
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
  [`.${dlSectorBlack}`]: {
    fill: "#686980"
  },
  [`.${dlSectorRed}`]: {
    fill: "#773e50"
  }
});

export const highlightedDlRed = css`
  fill: #773e50;
`;
export const highlightedDlBlack = css`
  fill: #686980;
`;
export const highlightedDlGreen = css`
  fill: #5c665a;
`;
export const highlightedDlSectorBlack = css`
  fill: #686980;
`;
export const highlightedDlSectorRed = css`
  fill: #773e50;
`;

export const chipImageClassName = css`
  pointer-events: none;
`;

export const chipsLayerClassName = css`
  pointer-events: none;
`;
