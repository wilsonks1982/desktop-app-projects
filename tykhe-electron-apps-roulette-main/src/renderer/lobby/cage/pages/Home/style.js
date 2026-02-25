import { css } from "@emotion/css";
import styled from "@emotion/styled";

import TykheLogo from '../../assets/images/dealer/TykheLogo.png';


export const Container = styled.div`
    width: 1920px;
    height: 1200px;
    background: black;

    position: relative;

    display: grid;
    grid-template-columns: repeat(32, 1fr);
    grid-template-rows: repeat(20, 1fr);

    font-family: Roboto;
    font-size: 1.5rem;

`


export const TykheLogoImg = styled.div`
  position: absolute;
  margin-left: 24px;
  height: 12%;
  width: 12%;
  top: 1%;
  left: -2%;

  background-image: url(${TykheLogo});
  background-repeat: no-repeat;
  background-size: contain;
  background-position: top;

`

export const Header = styled.div`
    position: absolute;
    left: 33%;
    top: 1%;
    text-align: center;
    font-size: 4rem;
    color: white;
`

export const DateAndTime = styled.div`
    position: absolute;
    left: 1%;
    top: 94%;
    text-align: center;
    text-transform: uppercase;
    font-size: 1.5rem;
    color: white;
`

export const SoftwareVersion = styled.div`
    position: absolute;
    left: 80%;
    top: 94%;
    text-align: center;
    text-transform: uppercase;
    font-size: 1.5rem;
    color: white;
`

export const ServerStatus = styled.div`
    position: absolute;
    left: 1%;
    top: 90%;
    text-align: center;
    font-size: 1.5rem;
    color: white;
`

export const TableArea = styled.section`
    position: relative;
    grid-column: 2 / -2;
    grid-row: 4 / -4;
    font-size: 1.5rem;
`
export const AttendantButtonArea = styled.section`
    position: relative;
    grid-column: 13 / 22;
    grid-row: 18 / 20;
    text-align: center;
    font-size: 1.5rem;
`
