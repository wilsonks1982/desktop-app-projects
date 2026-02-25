import React from 'react';
import { func, object, } from 'prop-types';
import { cx, } from '@emotion/css';

import { BetSectorLabel, } from '../../primitives';

import {
  dlText, dlSectorBlack, dlSectorRed, highlight,
} from './style';

const labelStyle = {
  fontSize: 14,
};

const SectorBets = ({ onPointerDown, onTouchStart, onClick, highlights, locales, }) => {
  const { twoToOne, firstDozen, secondDozen, thirdDozen, firstHalf, secondHalf, even, odd, red, black, } = locales;
  return (
    <g onClick={onClick} onTouchStart={onTouchStart} onPointerDown={onPointerDown}>
      <g
        id="index-702"
        data-transform="479.2667 92.8667"
        className={cx({ [highlight]: highlights[702], })}
        transform="translate(468.6 80.2)"
      >
        <path d="M0,0v40h30c3.3,0,6-2.7,6-6v-34z" className={dlSectorBlack} />
        <BetSectorLabel labelStyle={labelStyle} width="36" height="40" label={twoToOne} className={dlText} />
      </g>
      <g
        id="index-701"
        data-transform="479.2667 52.8667"
        className={cx({ [highlight]: highlights[701], })}
        transform="translate(468.6 40.2)"
      >
        <path d="M0,0h36v40h-36z" className={dlSectorBlack} />
        <BetSectorLabel labelStyle={labelStyle} width="36" height="40" label={twoToOne} className={dlText} />
      </g>
      <g
        id="index-700"
        data-transform="479.2667 12.8667"
        className={cx({ [highlight]: highlights[700], })}
        transform="translate(468.6 0.2)"
      >
        <path d="M0,0v40h36v-34c0-3.3-2.7-6-6-6z" className={dlSectorBlack} />
        <BetSectorLabel labelStyle={labelStyle} width="36" height="40" label={twoToOne} className={dlText} />
      </g>
      <g
        id="index-800"
        data-transform="101.2667 126.8667"
        className={cx({ [highlight]: highlights[800], })}
        transform="translate(36.6, 120.2)"
      >
        <path d="M0,0h144v28h-144z" className={dlSectorBlack} />
        <BetSectorLabel labelStyle={labelStyle} width="144" height="28" label={firstDozen} className={dlText} />
      </g>
      <g
        id="index-801"
        data-transform="245.2667 126.8667"
        className={cx({ [highlight]: highlights[801], })}
        transform="translate(180.6 120.2)"
      >
        <path d="M0,0h144v28h-144z" className={dlSectorBlack} />
        <BetSectorLabel
          labelStyle={labelStyle}
          width="144"
          height="28"
          label={secondDozen}
          className={dlText}
        />
      </g>
      <g
        id="index-802"
        data-transform="389.2667 126.8667"
        className={cx({ [highlight]: highlights[802], })}
        transform="translate(324.6 120.2)"
      >
        <path d="M0,0h144v28h-144z" className={dlSectorBlack} />
        <BetSectorLabel labelStyle={labelStyle} width="144" height="28" label={thirdDozen} className={dlText} />
      </g>
      <g
        id="index-900"
        data-transform="65.2667 154.8667"
        className={cx({ [highlight]: highlights[900], })}
        transform="translate(36.6, 148.2)"
      >
        <path d="M0,0v22c0,3.3,2.7,6,6,6h66v-28z" className={dlSectorBlack} />
        <BetSectorLabel labelStyle={labelStyle} width="72" height="28" label={firstHalf} className={dlText} />
      </g>
      <g
        id="index-901"
        data-transform="137.2667 154.8667"
        className={cx({ [highlight]: highlights[901], })}
        transform="translate(108.6 148.2)"
      >
        <path d="M0,0h72v28h-72L0,0z" className={dlSectorBlack} />
        <BetSectorLabel labelStyle={labelStyle} width="72" height="28" label={even} className={dlText} />
      </g>
      <g
        id="index-902"
        data-transform="281.2667 154.8667"
        className={cx({ [highlight]: highlights[902], })}
        transform="translate(252.6 148.2)"
      >
        <path d="M0,0h72v28h-72z" className={dlSectorBlack} />
        <BetSectorLabel labelStyle={labelStyle} width="72" height="28" label={black} className={dlText} />
      </g>
      <g
        id="index-903"
        data-transform="209.2667 154.8667"
        className={cx({ [highlight]: highlights[903], })}
        transform="translate(180.6 148.2)"
      >
        <path d="M0,0h72v28h-72z" className={dlSectorRed} />
        <BetSectorLabel labelStyle={labelStyle} width="72" height="28" label={red} className={dlText} />
      </g>
      <g
        id="index-904"
        data-transform="353.2667 154.8667"
        className={cx({ [highlight]: highlights[904], })}
        transform="translate(324.6, 148.2)"
      >
        <path d="M0,0h72v28h-72z" className={dlSectorBlack} />
        <BetSectorLabel labelStyle={labelStyle} width="72" height="28" label={odd} className={dlText} />
      </g>
      <g
        id="index-905"
        data-transform="425.2667 154.8667"
        className={cx({ [highlight]: highlights[905], })}
        transform="translate(396.6 148.2)"
      >
        <path d="M0,0v28h66c3.3,0,6-2.7,6-6v-22z" className={dlSectorBlack} />
        <BetSectorLabel labelStyle={labelStyle} width="72" height="28" label={secondHalf} className={dlText} />
      </g>
    </g>
  );
};

SectorBets.propTypes = {
  onPointerDown: func,
  onTouchStart: func,
  onClick: func,
  highlights: object,
  locales: object,
};

SectorBets.defaultProps = {
  onPointerDown: () => {},
  onTouchStart: () => {},
  onClick: () => {},
  highlights: {},
  locales: {},
};

export default SectorBets;
