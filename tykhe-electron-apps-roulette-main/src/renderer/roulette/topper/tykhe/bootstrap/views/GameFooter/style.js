import { css } from '@emotion/css';
const fadeInAnimation = keyframes`
    0% {opacity:0;}
    100% {opacity:1;}
`;
export const gameFooterClassName = css`
    z-index:4;
    animation: ${fadeInAnimation} 0.27s;
`