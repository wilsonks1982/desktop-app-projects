import { css } from "@emotion/css";
import styled from "@emotion/styled";

export const Container = styled.div`
    background: black;

    position: relative;

    display: grid;
    grid-template-columns: repeat(32, 1fr);
    grid-template-rows: repeat(20, 1fr);

    font-family: Roboto;

`
export const HeaderClass = css`
    position: absolute;
    color: rgb(255, 255, 255);
    grid-column: 1 / 20;
    grid-row: 1 / 3;
    text-align: left;
`
export const SubHeaderClass = css`
    position: absolute;
    color: rgb(255, 255, 255);
    grid-column: 22 / 32;
    grid-row: 1 / 2;
    text-align: right;
`

export const ActionButtons = styled.section`
    position: relative;
    grid-column: 7 / 14;
    grid-row: 4 / 11;

    // border: 1px solid white;
` 

export const RedActionButtons = styled.section`
    position: relative;
    grid-column: 7 / 14;
    grid-row: 12 / 15;

    // border: 1px solid white;
` 

export const RecordButtons = styled.section`
    position: relative;
    grid-column: 21 / 28;
    grid-row: 4 / 14;

    // border: 1px solid white;
` 

export const CloseButtonArea = styled.section`
    position: relative;
    grid-column: 14 / 21;
    grid-row: 18 / 20;
    text-align: center;

`