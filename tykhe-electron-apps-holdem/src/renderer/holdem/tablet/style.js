import { injectGlobal } from '@emotion/css'
import styled from "@emotion/styled";

import GreenTableImg from "./assets/images/GreenTable.jpg";
import BlueTableImg from "./assets/images/BlueTable.jpg";

import RobotoRegularW2 from './assets/fonts/Roboto-Regular.woff2';
import RobotoMediumW2 from './assets/fonts/Roboto-Medium.woff2';
import RobotoBoldW2 from './assets/fonts/Roboto-Bold.woff2';
import RobotoLightW2 from './assets/fonts/Roboto-Light.woff2';
import RobotoItalicW2 from './assets/fonts/Roboto-Italic.woff2';
import Anton from './assets/fonts/anton-latin-400-normal.woff'

import RubicLight from './assets/fonts/Rubik/Rubik-Light.ttf'
import RubicRegular from './assets/fonts/Rubik/Rubik-Regular.ttf'
import RubicMedium from './assets/fonts/Rubik/Rubik-Medium.ttf'
import RubicSemiBold from './assets/fonts/Rubik/Rubik-SemiBold.ttf'
import RubicBold from './assets/fonts/Rubik/Rubik-Bold.ttf';
import RubicExtraBold from './assets/fonts/Rubik/Rubik-ExtraBold.ttf'
import RubicBlack from './assets/fonts/Rubik/Rubik-Black.ttf'


injectGlobal`
    * {
        box-sizing: border-box;
        list-style: none;
        -webkit-tap-highlight-color:transparent;
    }
    

  
    html,body,#root,#app{
      width:100%;
      height:100%;
      font-family: Roboto,sans-serif;
      touch-action:manipulation;
      background-color:var(--background-color, #fff);
      color: '#bfd6ff';
      overscroll-behavior-y: contain;
      
      &.desktop-body{
          position:relative;
          display:flex;
          align-items:center;
          justify-content:center;
      }
      
      &.desktop-app{
          width:1920px;
          height:1200px;
          flex:none;
          flex-shrink:0;
          transform-origin:center;
        }
    }
    
    #root{
        background:transparent;
    }
    
    #app{
        overflow:hidden;
    }
    
    
    @font-face {
        font-family: Rubik;
        src: url(${RubicLight});
        font-weight: 300;
    }

    @font-face {
        font-family: Rubik;
        src: url(${RubicRegular});
        font-weight: 400;
    }
    @font-face {
        font-family: Rubik;
        src: url(${RubicMedium});
        font-weight: 500;
    }
    @font-face {
        font-family: Rubik;
        src: url(${RubicSemiBold});
        font-weight: 600;
    }

    @font-face {
        font-family: Rubik;
        src: url(${RubicBold});
        font-weight: 700;
    }

    @font-face {
        font-family: Rubik;
        src: url(${RubicExtraBold});
        font-weight: 800;
    }
    @font-face {
        font-family: Rubik;
        src: url(${RubicBlack});
        font-weight: 900;
    }

        
    @font-face{
        font-family:'Anton';
        font-style:italic;
        font-weight:400;
        src:url(${Anton});
    }
        
    @font-face{
        font-family:'Roboto';
        font-style:italic;
        font-weight:400;
        src:url(${RobotoItalicW2});
    }

    @font-face {
        font-family:'Roboto';
        font-style:normal;
        font-weight:300;
        src: url(${RobotoLightW2});
    }

    @font-face{
        font-family:'Roboto';
        font-style:normal;
        font-weight:400;
        src:url(${RobotoRegularW2});
    }
    
    @font-face{
        font-family:'Roboto';
        font-style:normal;
        font-weight:500;
        src:url(${RobotoMediumW2});
    }
    @font-face{
        font-family:'Roboto';
        font-style:normal;
        font-weight:700;
        src:url(${RobotoBoldW2});
    }
  
`
import './assets/css/prime/primereact.css';
import './assets/css/prime/primeflex.css';
import './assets/css/prime/primeicons.css';
import './assets/css/prime/lara-light-blue/theme.css'

import './assets/css/layout/layout-blue.css'
import './assets/css/theme/theme-bluegrey.css'

import './assets/css/tykhe/others.css'


export const Container = styled.div`
    position: relative;
    width: 1920px;
    height: 1200px;

    background-image: url('${props => props.pokerVariant == "Texas" ? GreenTableImg : BlueTableImg}');
    background-repeat: no-repeat;
    background-size: cover;
    background-position: center center;

`

export const TopBarContainer = styled.div`
    padding: 10px;
    height: 60px;
    color: wheat;
    position: absolute;
    left: 0;
    top: 0;
    width: 100%;
    z-index: 999;

    display: flex;
    align-items: center;
    justify-content: space-between;
    -webkit-app-region: drag;
`