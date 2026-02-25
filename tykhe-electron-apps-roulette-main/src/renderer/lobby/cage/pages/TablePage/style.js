import styled from '@emotion/styled'

import Background from '../../assets/images/dealer/Background.png';
import TykheTransparent from '../../assets/images/dealer/Tykhe_transparent.png';
import TykheLogo from '../../assets/images/dealer/TykheLogo.png';
import GameName from '../../assets/images/dealer/AndharBahar.png'

import GoldenFrameImg from '../../assets/images/dealer/Frame5.png'

import InfoImg from '../../assets/images/dealer/True.png';
import InfoOffImg from '../../assets/images/dealer/False.png';

import StartOnImg from '../../assets/images/dealer/reset1.png';
import StartOffImg from '../../assets/images/dealer/reset.png';

import BetDetailsImg from '../../assets/images/dealer/BetDetails.png';
import UpdateImg from '../../assets/images/dealer/trueUpdate.png';

export const Container = styled.div`
  width: 1920px;
  height: 1200px;

  background-image: url(${Background});
  background-repeat: no-repeat;
  background-size: cover;
  background-position: top;

  display:grid;
  grid-template-columns: repeat(48,40px);
  grid-template-rows: repeat(25,48px);

  transition: transform 0.2s linear;

`;
export const GoldenFrame = styled.div`
  width: 1920px;
  height: 1200px;

  background-image: url(${GoldenFrameImg});
  background-repeat: no-repeat;
  background-size: cover;
  background-position: top;
`;


export const TykheTransparentImg = styled.div`
  position: absolute;
  width: 65%;
  height: 65%;
  bottom: 18%;
  left: 18%;
  opacity: 0.4;
  scale: .8;

  background-image: url(${TykheTransparent});
  background-repeat: no-repeat;
  background-size: contain;
  background-position: top;

`

export const TykheLogoImg = styled.div`
  position: absolute;
  margin-left: 24px;
  height: 12%;
  width: 12%;
  top: 1%;
  left: 85%;
  opacity: 0.6;

  background-image: url(${TykheLogo});
  background-repeat: no-repeat;
  background-size: contain;
  background-position: top;

`

export const GameNameImg = styled.div`
  position: absolute;
  width: 45%;
  height: 11%;
  top: 1%;
  left: 29%;

  background-image: url(${GameName});
  background-repeat: no-repeat;
  background-size: contain;
  background-position: top;

`

export const StatusTitle = styled.div`
  position: absolute;
  top: 94%;
  left: 61%;
  text-align: center;
  text-transform: uppercase;
  font-size: 40px;
  color: brown;
`;



export const StartBtn = styled.div`
  position: absolute;
  height: 10%;
  top: 90%;
  left: 42%;
  width: 18%;

  background-image: url(${StartOnImg});
  background-repeat: no-repeat;
  background-size: contain;
  background-position: top;
`

export const CancelBtn = styled.div`
  position: absolute;
  height: 10%;
  top: 90%;
  left: 42%;
  width: 18%;

  background-image: url(${StartOffImg});
  background-repeat: no-repeat;
  background-size: contain;
  background-position: top;
`



export const BetDetailsBtn = styled.div`
  position: absolute;
  height: 12%;
  top: 89%;
  left: 91%;
  width: 7%;

  background-image: url(${BetDetailsImg});
  background-repeat: no-repeat;
  background-size: contain;
  background-position: top;
`


export const InfoOnBtn = styled.div`
  position: absolute;
  height: 12%;
  top: 89%;
  left: 1%;
  width: 7%;

  background-image: url(${InfoImg});
  background-repeat: no-repeat;
  background-size: contain;
  background-position: top;
`


export const InfoOffBtn = styled.div`
  position: absolute;
  height: 12%;
  top: 89%;
  left: 1%;
  width: 7%;

  background-image: url(${InfoOffImg});
  background-repeat: no-repeat;
  background-size: contain;
  background-position: top;
`

export const UpdateBtn = styled.div`
  position: absolute;
  height: 12%;
  top: 89%;
  left: 80%;
  width: 7%;

  background-image: url(${UpdateImg});
  background-repeat: no-repeat;
  background-size: contain;
  background-position: top;
`


