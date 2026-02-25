import { css, keyframes } from "@emotion/css";
import styled from "@emotion/styled";
import { hex2rgba } from "../../../tykhe/utils";

import { theme } from "../../../tykhe/bootstrap";
const { palette, typography } = theme;

import HotAndColdContainerBg from '../../assets/images/Hot_Cold_panel.png'
import LimitsAndPayoutsContainerBg from '../../assets/images/Chartbg.png'

import minImage from '../../assets/images/min.png'
import maxImage from '../../assets/images/max.png'
import tableImage from '../../assets/images/table.png'

export const Container = styled.div`
  height: 100%;
  position: relative;
  top: 0;
  margin: auto auto;
`;

const fontStyles = css`
  font-family: ${typography.font}, sans-serif;
  font-style: normal;
  font-stretch: normal;
  line-height: normal;
  letter-spacing: normal;
  font-size: 20px;
  font-weight: 900;
  text-shadow: 1px 1px 1px rgba(0, 0, 0, 0.6);
`;

export const MinContainer = styled.div`
  position: absolute;
  font-size: 40px;
  width: 200px;
  height: 37px;
  top: 81.4%;
  left: -1%;
  margin: 0 auto;

  background-image: url(${minImage});
  background-repeat: no-repeat;
  background-size: contain;

`

export const MaxContainer = styled.div`
  position: absolute;
  font-size: 40px;
  width: 200px;
  height: 37px;
  top: 81.4%;
  left: 11%;
  margin: 0 auto;

  background-image: url(${maxImage});
  background-repeat: no-repeat;
  background-size: contain;

`

export const TableNameContainer = styled.div`
  position: absolute;
  font-size: 30px;
  width: 200px;
  height: 37px;
  top: 81.4%;
  left: 86%;
  margin: 0 auto;

  background-image: url(${tableImage});
  background-repeat: no-repeat;
  background-size: contain;

`


export const MinAmountContainer = styled.div`
  position: absolute;
  font-size: 26px;
  width: 200px;
  height: 49px;
  top: 82%;
  left: 5%;
  margin: 0 auto;
  line-height: 122%;

`

export const MaxAmountContainer = styled.div`
  position: absolute;
  font-size: 26px;
  width: 200px;
  height: 49px;
  top: 82%;
  left: 17%;
  margin: 0 auto;
  line-height: 122%;

`

export const TableNameStrContainer = styled.div`
  position: absolute;
  font-size: 22px;
  top: 82%;
  left: 93%;
  margin: 0 auto;
  line-height: 150%;


`
export const TableLimitText = styled.div`
  width: auto;
  margin-bottom: 10px;
  text-align: left;
  text-transform: uppercase;
  color: peachpuff;
  font-family: 'Roboto';
`;


export const StatsTableContainer = styled.div`
  position: absolute;
  top: 41%;
  right: 3%;
  width: 22%;

  background: #33113388;
`

export const HotAndColdContainer = styled.div`
  position: absolute;
  top: 2%;
  left: 2%;
  width: 24%;
  height: 29%;

  background-image: url(${HotAndColdContainerBg});
    background-repeat: no-repeat;
    background-size: cover;
    background-position: top;

`

export const PreviousSpinsContainer = styled.div`
  position : absolute;
  bottom: .3%;
  left: 1%;
  height: 12%;
`

export const StatusContainer = styled.div`
  position: absolute;
  top: 1%;
  left: 0;
  right: 0;
  margin: 0 auto;

`

export const StatusTitle = styled.div`
  font-family: ${typography.font}, sans-serif;
  color: ${palette.primaryContrast};
  font-style: normal;
  font-stretch: normal;
  line-height: normal;
  letter-spacing: normal;
  font-weight: 900;
  text-shadow: 1px 1px 1px rgba(0, 0, 0, 0.6);
  width: auto;
  margin-bottom: 10px;
  text-align: center;
  text-transform: uppercase;
  font-size: 28px;
 
`;


export const HotNumberContainer = styled.div`
  position: relative;
  top: 28%;
  left:5%;
  width: 40%;
  height: 65%;

  display: grid;
  grid-template-columns: auto auto;
  justify-content: space-around;
  align-content: space-around;

  
  ${'' /* background: #33113388; */}
`

export const ColdNumberContainer = styled.div`
  position: relative;
  top: -37%;
  left:56%;
  width: 40%;
  height: 65%;

  display: grid;
  grid-template-columns: auto auto;
  justify-content: space-around;
  align-content: space-around;

  ${'' /* background: #33113388; */}
`

export const LimitsAndPayoutsContainer = styled.div`
  position: absolute;
  top: 36%;
  left: 2%;
  width: 24%;
  height: 43%;
  padding-top: 1%;
  padding-left: 1%;

  background-image: url(${LimitsAndPayoutsContainerBg});
    background-repeat: no-repeat;
    background-size: cover;
    background-position: top;
`