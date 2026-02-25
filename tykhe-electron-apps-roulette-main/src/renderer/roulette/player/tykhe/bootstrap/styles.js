import { injectGlobal } from '@emotion/css'
import { css, keyframes } from '@emotion/css';


import RobotoRegularW2 from './assets/fonts/Roboto-Regular.woff2';
import RobotoMediumW2 from './assets/fonts/Roboto-Medium.woff2';
import RobotoBoldW2 from './assets/fonts/Roboto-Bold.woff2';
import RobotoLightW2 from './assets/fonts/Roboto-Light.woff2';
import RobotoItalicW2 from './assets/fonts/Roboto-Italic.woff2';



import { theme } from './theme';

const palette = theme.palette;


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
      background-color:var(--background-color, #000);
      color: ${palette.foreground};
      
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

/* ANIMATIONS */
export const fadeInAnimation = /*#__PURE__*/keyframes("from{opacity:0;}to{opacity:1;}");
export const sixteenByNineClassName = /*#__PURE__*/css("display:flex;justify-content:center;align-items:center;body{width:1440px;height:810px;margin:0 auto;}");