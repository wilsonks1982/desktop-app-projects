import styled from "@emotion/styled";

import Background from '../../../../assets/images/dealer/Frame2.png'
import Joker from '../../../../assets/images/dealer/joker.png'

export const Container = styled.div`
    position: relative;

    grid-column: 1 / 14;
    grid-row: 4 / -3;
    margin-bottom: 4px;

    background-image: url(${Background});
    background-repeat: no-repeat;
    background-size: contain;

    display:grid;
    grid-template-columns: 1fr;
    grid-template-rows: 1fr 2fr;
`

export const JokerImg = styled.div`
    position: absolute;
    width: 60%;
    height: 34%;
    top: 3%;
    left: 15%;

    background-image: url(${Joker});
    background-repeat: no-repeat;
    background-size: contain;
`

export const JokerCard = styled.div`
    position: absolute;
    width: 60%;
    height: 34%;
    top: 37%;
    left: 15%;
`