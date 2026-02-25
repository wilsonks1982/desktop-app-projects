import styled from "@emotion/styled";


import playerImage from "../../assets/images/Player.png";

import balanceImage from "../../assets/images/balance.png";
import statusImage from "../../assets/images/balance.png";
import roundBetsImage from "../../assets/images/roundBets.png";
import cardImage from "../../assets/images/v48_3631.png";
import glowImage from "../../assets/images/glow.png";
import potImage from "../../assets/images/pot.png";
import potMeterImage from "../../assets/images/mainPotMeter.png";


import checkBtnImage from "../../assets/images/buttons/CheckBtnImg.png"
import callBtnImage from "../../assets/images/buttons/CallBtnImg.png"
import allInBtnImage from "../../assets/images/buttons/AllInBtnImg.png"
import foldBtnImage from "../../assets/images/buttons/FoldBtnImg.png"
import betBtnImage from "../../assets/images/buttons/BetBtnImg.png"
import raiseBtnImage from "../../assets/images/buttons/RaiseBtnImg.png"

import TexasLimitImg from "../../assets/images/table/TexasLimit.png"
import TexasPotLimitImg from "../../assets/images/table/TexasPotLimit.png"
import TexasNoLimitImg from "../../assets/images/table/TexasNoLimit.png"

import OmahaLimitImg from "../../assets/images/table/OmahaLimit.png"
import OmahaPotLimitImg from "../../assets/images/table/OmahaPotLimit.png"
import OmahaNoLimitImg from "../../assets/images/table/OmahaNoLimit.png"


export const Container = styled.div`
  width: 1920px;
  height: 1200px;
  position: absolute;
  overflow: hidden;



  display:grid;
  grid-template-columns: repeat(40,48px);
  grid-template-rows: repeat(29,42px);

  overscroll-behavior-y: contain;
  user-select: none;
`;

export const GameName = styled.div`
  position: absolute;
  top: 0%;
  left: 42%;
  width: 300px;
  height: 70px;

  background: url('${props => 
    props.pokerVariant == "Texas" && props.betLimit == "Limit" ? TexasLimitImg : 
    props.pokerVariant == "Texas" && props.betLimit == "Pot Limit" ? TexasPotLimitImg : 
    props.pokerVariant == "Texas" && props.betLimit == "No Limit" ? TexasNoLimitImg : 
    props.pokerVariant == "Omaha" && props.betLimit == "Limit" ? OmahaLimitImg : 
    props.pokerVariant == "Omaha" && props.betLimit == "Pot Limit" ? OmahaPotLimitImg : 
    OmahaNoLimitImg }'
  );
  background-repeat: no-repeat;
  background-position: center center;
  background-size: contain;
  scale: 4;
  margin-top: ${props => 
    props.pokerVariant == "Texas" && props.betLimit == "Limit" ? '54px' : 
    props.pokerVariant == "Texas" && props.betLimit == "Pot Limit" ? '28px' : 
    props.pokerVariant == "Texas" && props.betLimit == "No Limit" ? '28px' : 
    props.pokerVariant == "Omaha" && props.betLimit == "Limit" ? '44px' : 
    props.pokerVariant == "Omaha" && props.betLimit == "Pot Limit" ? '44px' : 
    '44px' };
`;

export const SidePotsArea = styled.div`
  position: absolute;
  left: 20%;
  top: 12%;
  width: ${133 * 9}px;
  height: 133px;

  display: flex;
  flex-direction: row;
  flex-wrap: nowrap;
  justify-content: space-around;

`

export const MainPotContainer = styled.div `
  width: 133px;
  height: 133px;

  background: url(${potImage});
  background-repeat: no-repeat;
  background-position: center center;
  background-size: contain;
  z-index: 110;

  display: flex;
  align-items: flex-end;
  justify-content: center;
`;

export const MainPotMeter = styled.div`
  min-width: 200px;
  width: min-content;
  height: 50px;

  text-align: center;

  font-family: "Rubik";
  font-weight: 600;
  font-style: normal;
  font-size: 2rem;
  color: burlywood;
  background-color:  rgba(0, 0, 0, .5);

  border: 10px solid;
  border-image-slice: 1;
  border-width: 3px;
  border-image-source: linear-gradient(to right, #BF953F, #FCF6BA, #B38728, #FBF5B7, #AA771C);

`

export const VideoContainer = styled.div`
    position: relative;
    grid-column: 3/-3;
    grid-row: 1/-12;
    z-index: 1001;
    margin-top: -206px;  
`

export const WinAmount = styled.div`
  position: relative;

  grid-row: 15/17;
  grid-column: 3/-3;
  width: 100%;
  font-family: 'Rubik';
  font-weight: 700;
  font-style: normal;
  font-size: 4rem;
  opacity: 1;
  color: chartreuse;
  text-align: center;
  z-index: 1002;
  margin-top: -8px;

  display: flex;
  justify-content: space-evenly;

`
export const LostMessage = styled.div`
  position: relative;
  grid-row: 5/7;
  grid-column: 1/-1;
  width: 100%;
  font-family: 'Rubik';
  font-weight: 700;
  font-size: 3rem;
  opacity: 1;
  color: chartreuse;
  text-align: center;
  z-index: 1002;
  margin-top: 12px;
`



export const WinHand = styled.div`
    position: relative;
    grid-row: 4/7;
    grid-column: 3/-3;
    width: 100%;
    font-family: 'Rubik';
    font-weight: 700;
    font-size: 4rem;
    opacity: 1;
    color: gold;
    text-align: center;
    z-index: 1002;
    margin-top: 42px;
`

export const LostHand = styled.div`
    position: relative;
    grid-row: 15/17;
    grid-column: 1/-1;
    width: 100%;
    font-family: 'Rubik';
    font-weight: 700;
    font-size: 3rem;
    opacity: 1;
    color: gold;
    text-align: center;
    z-index: 1002;
    margin-top: 12px;
`

export const Balance = styled.div`
  width: 156px;
  height: 75px;
  background: url(${balanceImage});
  background-repeat: no-repeat;
  background-position: center center;
  background-size: contain;
  opacity: 1;
  position: relative;
  top: 84px;
  left: 5px;
  z-index: 90;
`;


export const BalanceAmount = styled.span`
  width: 142px;
  color: rgba(255, 255, 255, 1);
  position: absolute;
  top: 24%;
  font-family: Croissant One;
  font-weight: Regular;
  font-size: 22px;
  opacity: 1;
  text-align: center;
`;

export const Status = styled.div`
  width: 156px;
  height: 75px;
  background: url(${statusImage});
  background-repeat: no-repeat;
  background-position: center center;
  background-size: cover;
  opacity: 1;
  position: absolute;
  top: 120px;
  left: 5px;
  z-index: 80;
`;

export const StatusMirror = styled.div`
  width: 156px;
  height: 75px;
  background: url(${statusImage});
  background-repeat: no-repeat;
  background-position: center center;
  background-size: cover;
  opacity: 1;
  position: absolute;
  top: 120px;
  left: 280px;
  z-index: 80;
`;

export const StatusStr = styled.span`
  width: 142px;
  color: lightcoral;
  position: absolute;
  top: 35%;
  font-family: "Gelasio";
  font-style: normal;
  font-weight: 400;
  font-size: 18px;
  line-height: 110%;
  text-align: center;
  color: #de8649;
`;

export const RoundBets = styled.div`
  width: 140px;
  height: 88px;
  background: url(${roundBetsImage});
  background-repeat: no-repeat;
  background-position: center center;
  background-size: cover;
  opacity: 1;
  position: absolute;
  top: 84px;
  left: 156px;
  z-index: 80;
`;

export const RoundBetsMirror = styled.div`
  width: 140px;
  height: 88px;
  background: url(${roundBetsImage});
  background-repeat: no-repeat;
  background-position: center center;
  background-size: cover;
  opacity: 1;
  position: absolute;
  top: 84px;
  left: 136px;
  z-index: 80;
`;

export const Round1Bet = styled.span`
  width: 142px;
  color: rgba(255, 255, 255, 1);
  position: absolute;
  top: 10%;
  font-family: Croissant One;
  font-weight: Regular;
  font-size: 22px;
  opacity: 0.6;
  text-align: center;
`;

export const Round2Bet = styled.span`
  width: 142px;
  color: rgba(255, 255, 255, 1);
  position: absolute;
  top: 35%;
  font-family: Croissant One;
  font-weight: Regular;
  font-size: 22px;
  opacity: 0.6;
  text-align: center;
`;

export const Round3Bet = styled.span`
  width: 142px;
  color: rgba(255, 255, 255, 1);
  position: absolute;
  top: 60%;
  font-family: Croissant One;
  font-weight: Regular;
  font-size: 22px;
  opacity: 0.6;
  text-align: center;
`;

export const CurrentBetContainer = styled.div`
  width: 136px;
  height: 148px;
  opacity: 1;
  position: absolute;
  top: 84px;
  left: 156px;
  z-index: 80;
`;

export const CurrentBetContainerMirror = styled.div`
  width: 136px;
  height: 148px;
  opacity: 1;
  position: absolute;
  top: 84px;
  left: 136px;
  z-index: 80;
`;

export const CurrentBet = styled.div`
  width: 138px;
  height: 35px;
  background: url(${roundBetsImage});
  background-repeat: no-repeat;
  background-position: center center;
  background-size: cover;
  opacity: 1;
  position: absolute;
  top: 0;
  left: 0;
  z-index: 80;
`;

export const Card1 = styled.div`
  width: 62px;
  height: 92px;
  background: url(${cardImage});
  background-repeat: no-repeat;
  background-position: center center;
  background-size: cover;
  opacity: 1;
  position: absolute;
  top: 42px;
  left: 4px;
  z-index: 80;
`;

export const Card2 = styled.div`
  width: 62px;
  height: 92px;
  background: url(${cardImage});
  background-repeat: no-repeat;
  background-position: center center;
  background-size: cover;
  opacity: 1;
  position: absolute;
  top: 42px;
  left: 70px;
  z-index: 80;
`;

export const PlayerHeader = styled.div`
  grid-row: -1 / -3;
  grid-column: 2 / 10;
  font-family: 'Rubik';
  font-weight: 700;
  font-size: 43px;
  color: burlywood;
  text-transform: uppercase;
`;




export const AllInBtn = styled.div`
  position: absolute;
  top: 54%;
    left: 3%;
    width: 237px;
    height: 177px; 


  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 10px 0px;
  cursor: pointer;

  background: url(${allInBtnImage});
  background-repeat: no-repeat;
  background-position: center center;
  background-size: contain;
`;

export const FoldBtn = styled.div`
  position: absolute;
  top: 54%;
  left: 18%;
  width: 237px;
  height: 177px; 

  cursor: pointer;
  background: url(${foldBtnImage});
  background-repeat: no-repeat;
  background-position: center center;
  background-size: contain;
`;




export const RaiseBtn = styled.div`
  position: absolute;
  top: 54%;
  left: 85%;
  width: 237px;
  height: 177px; 


  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 10px 0px;
  cursor: pointer;

  background: url(${raiseBtnImage});
  background-repeat: no-repeat;
  background-position: center center;
  background-size: contain;
`;



export const BetBtn = styled.div`
  position: absolute;
  top: 54%;
  left: 85%;
    width: 237px;
    height: 177px; 


  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 10px 0px;
  cursor: pointer;

  background: url(${betBtnImage});
  background-repeat: no-repeat;
  background-position: center center;
  background-size: contain;
`;


export const RaiseSliderArea = styled.div`
  position: absolute;
  top: 33%;
  left: 89%;
  width: 170px;
  height: 210px;
`


export const BetSliderArea = styled.div`
  position: absolute;
  top: 33%;
  left: 89%;
  width: 170px;
  height: 210px;
} 
`

export const PlusButton = styled.button`
position: absolute;
    top: 61%;
    left: 96%;
  width: 70px;
  height: 70px; 

  cursor: pointer;
  background-image: url(data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMjAgMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0iTTExIDloNHYyaC00djRIOXYtNEg1VjloNFY1aDJ2NHptLTEgMTFhMTAgMTAgMCAxIDEgMC0yMCAxMCAxMCAwIDAgMSAwIDIwem0wLTJhOCA4IDAgMSAwIDAtMTYgOCA4IDAgMCAwIDAgMTZ6IiBmaWxsPSIjZmZmZmZmIiBjbGFzcz0iZmlsbC0wMDAwMDAiPjwvcGF0aD48L3N2Zz4=);
  background-repeat: no-repeat,repeat;
  background-position: center;
  scale: 1;

`

export const MinusButton = styled.button`
  position: absolute;
  top: 61%;
  left: 80%;
  width: 70px;
  height: 70px; 

  cursor: pointer;
  background-image: url('data:image/svg+xml;base64,PHN2ZyB2aWV3Qm94PSIwIDAgMjAgMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0iTTEwIDIwYTEwIDEwIDAgMSAxIDAtMjAgMTAgMTAgMCAwIDEgMCAyMHptMC0yYTggOCAwIDEgMCAwLTE2IDggOCAwIDAgMCAwIDE2em01LTl2Mkg1VjloMTB6IiBmaWxsPSIjZmZmZmZmIiBjbGFzcz0iZmlsbC0wMDAwMDAiPjwvcGF0aD48L3N2Zz4=');
  background-repeat: no-repeat, repeat;
  background-position: center;
  scale: 1;    

`

export const CallBtn = styled.div`
  position: absolute;
  top: 54%;
  left: 70%;
    width: 237px;
    height: 177px; 


  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 8px 16px;
  cursor: pointer;

  background: url(${callBtnImage});
  background-repeat: no-repeat;
  background-position: center center;
  background-size: contain;
`;

export const CheckBtn = styled.div`
position: absolute;
top: 54%;
left: 70%;
    width: 237px;
    height: 177px; 


  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 8px 16px;
  cursor: pointer;

  background: url(${checkBtnImage});
  background-repeat: no-repeat;
  background-position: center center;
  background-size: contain;

`;

export const BtnTxt = styled.span`
  width: 75px;
  height: 95px;

  font-family: 'Robik';
  font-style: normal;
  font-weight: 700;
  font-size: 2rem;
  line-height: 43px;
  /* identical to box height */

  display: flex;
  align-items: center;
  text-align: center;

  color: #006064;

  /* Inside auto layout */

  flex: none;
  order: 0;
  flex-grow: 0;
`;
export const NewGameText = styled.span`
  width: 150px;
  height: 25px;

  font-family: "Acme";
  font-style: normal;
  font-weight: 400;
  font-size: 28px;
  line-height: 43px;
  /* identical to box height */

  display: flex;
  align-items: center;
  text-align: center;

  color: #161313;

  /* Inside auto layout */

  flex: none;
  order: 0;
  flex-grow: 0;
`;

export const BtnTxtAmount = styled.span`
  min-width: 200px;
  width: min-content;
  height: 33px;

  font-family: "Rubik";
  font-weight: 600;
  font-style: normal;
  font-size: 2rem;
  line-height: 110%;
  /* identical to box height, or 33px */

  text-align: center;

  color: #ffffff;

  /* Inside auto layout */

  flex: none;
  order: 1;
  flex-grow: 0;
  margin-left: -25px;
`;

export const GameMessage = styled.div`
  grid-row: 15 / 16;
  grid-column: 12 / 30;

  font-style: normal;
  font-weight: 500;
  font-size: 28px;
  line-height: 110%;
  z-index: 110;
  /* or 36px */

  text-align: center;
  ${"" /* text-transform: lowercase; */}

  color: darkgray;
`;

export const TableHeader = styled.div`
  position: absolute;
  left: 41.51%;
  right: 39.17%;
  top: 0.37%;
  bottom: 93.89%;

  font-family: "Euphoria Script";
  font-style: normal;
  font-weight: 400;
  font-size: 56px;
  line-height: 110%;
  /* identical to box height, or 62px */

  text-align: center;

  color: #ff36;

  text-shadow: 0px 4px 4px rgba(0, 0, 0, 0.25), 0px 4px 4px rgba(0, 0, 0, 0.25);
`;

