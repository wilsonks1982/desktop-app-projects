import { css, keyframes } from "@emotion/css";
import styled from "@emotion/styled";
import { hex2rgba } from "../../../tykhe/utils";

import { theme } from "../../../tykhe/bootstrap";
const { palette } = theme;

import HotAndColdContainerBg from "../../assets/images/Hot_Cold_panel.png";
import LimitsAndPayoutsContainerBg from "../../assets/images/Chartbg.png";

import minImage from "../../assets/images/min.png";
import maxImage from "../../assets/images/max.png";
import tableImage from "../../assets/images/table.png";

export const Container = styled.div`
  height: 100%;
  position: relative;
  top: 0;
  margin: auto auto;
`;

export const StatusContainer = styled.div`
  position: absolute;
  font-size: 40px;
  top: 11%;
  left: 22%;
  right: 0;
  margin: 0 auto;
`;

export const MinContainer = styled.div`
  position: absolute;
  font-size: 40px;
  width: 200px;
  height: 49px;
  top: 1%;
  left: -1%;
  margin: 0 auto;

  background-image: url(${minImage});
  background-repeat: no-repeat;
  background-size: contain;
`;

export const MaxContainer = styled.div`
  position: absolute;
  font-size: 40px;
  width: 200px;
  height: 49px;
  top: 3%;
  left: -1%;
  margin: 0 auto;

  background-image: url(${maxImage});
  background-repeat: no-repeat;
  background-size: contain;
`;
export const MinAmountContainer = styled.div`
  position: absolute;
  font-size: 36px;
  width: 200px;
  height: 49px;
  top: 3%;
  left: 11.9%;
  margin: 0 auto;
  line-height: 140%;
`;

export const MaxAmountContainer = styled.div`
  position: absolute;
  font-size: 36px;
  width: 200px;
  height: 49px;
  top: 5.8%;
  left: 11.9%;
  margin: 0 auto;
  line-height: 140%;
`;

export const TableNameContainer = styled.div`
  position: absolute;
  font-size: 30px;
  width: 200px;
  height: 49px;
  top: 7%;
  left: 37%;
  margin: 0 auto;

  // background-image: url(${tableImage});
  // background-repeat: no-repeat;
  // background-size: contain;
`;

export const TableNameStrContainer = styled.div`
  position: absolute;
  font-size: 33px;
  top: 105px;
  left: 84%;
  margin: 0 auto;
  line-height: 182%;
`;
export const TableLimitText = styled.div`
  width: auto;
  margin-bottom: 10px;
  text-align: left;
  text-transform: uppercase;
  color: #fffd55;
  font-family: "Roboto";
  font-size: 42px;
  font-weight: 700;
`;
export const TableNameText = styled.div`
  width: auto;
  margin-bottom: 10px;
  text-align: left;
  text-transform: uppercase;
  color: #f5c36b;
  font-family: "Roboto";
  font-size: 42px;
  font-weight: 700;
`;

export const StatsTableContainer = styled.div`
  position: absolute;
  top: 73.5%;
  right: 3%;
  width: 73%;

  background: #33113388;
`;

export const HotAndColdContainer = styled.div`
  position: absolute;
  top: 54%;
  left: 56%;
  width: 41%;
  height: 15%;

  background-image: url(${HotAndColdContainerBg});
  background-repeat: no-repeat;
  background-size: contain;
  background-position: top;
`;

export const PreviousSpinsContainer = styled.div`
  position: absolute;
  top: 11%;
  left: 2%;
  height: 86%;
`;

export const StatusTitle = styled.div`
  width: auto;
  margin-bottom: 10px;
  text-align: center;
  text-transform: uppercase;
  color: #f5c36b;
`;

export const HotNumberContainer = styled.div`
  position: relative;
  top: 28%;
  left: 5%;
  width: 40%;
  height: 65%;

  display: grid;
  grid-template-columns: auto auto;
  justify-content: space-around;
  align-content: space-around;

  ${"" /* background: #33113388; */}
`;

export const ColdNumberContainer = styled.div`
  position: relative;
  top: -37%;
  left: 56%;
  width: 40%;
  height: 65%;

  display: grid;
  grid-template-columns: auto auto;
  justify-content: space-around;
  align-content: space-around;

  ${"" /* background: #33113388; */}
`;

export const LimitsAndPayoutsContainer = styled.div`
  position: absolute;
  top: 73%;
  left: 24%;
  width: 33%;
  height: 19%;
  padding-top: 2%;
  padding-left: 1%;

  background-image: url(${LimitsAndPayoutsContainerBg});
  background-repeat: no-repeat;
  background-size: cover;
  background-position: top;
`;
