import styled from "@emotion/styled";

import Background from '../../../../assets/images/dealer/Frame1.png'
import Header from '../../../../assets/images/dealer/AndharCard.png'


export const Container = styled.div`
    position: relative;

    grid-column: 14 / -2;
    grid-row: -13 / -3;
    scale: 1.008;

    background-image: url(${Background});
    background-repeat: no-repeat;
    background-size: contain;

    display:grid;
    grid-template-columns: repeat(32, 40px);
    grid-template-rows: repeat(8, 40px);

    padding: 80px 40px 80px 40px;

`

export const HeaderImg = styled.div`
    position: absolute;
    width: 25%;
    height: 15%;
    top: 0%;
    left: 70%;

    background-image: url(${Header});
    background-repeat: no-repeat;
    background-size: contain;
`

export const CardArea = styled.div`
    position: relative;
    grid-column : 1 / -1;
    grid-row: 1 / -1;

    // border: 2px solid black;
`

export const CardDiv = styled.div`
    position: absolute;
    left: ${props => props.left};
`