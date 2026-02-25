import React from 'react';
import { func, object, } from 'prop-types';
import { cx, } from '@emotion/css';

import { BetSectorLabel, } from '../../../primitives';

import {
  dlText, dlStroke, dlBets, highlight,
} from '../style';

const labelStyle = {
  fontSize: 16,
};

/* eslint-disable max-len */
const SectorBets = ({ highlights, locales: { jeuZero, voisins, orphelins, tiers, }, ...rest }) => (
  <g id="center" {...rest}>
    <line className={dlStroke} x1="422.8" y1="104.3" x2="422.8" y2="28.1" />
    <line className={dlStroke} x1="282.8" y1="104.3" x2="282.8" y2="28.3" />
    <line className={dlStroke} x1="198.3" y1="104.3" x2="142.3" y2="28.1" />
    <g id="index-1002" className={cx({ [highlight]: highlights[1002], })}>
      <rect x="283.3" y="31.3" className={dlBets} width="140" height="69" />
      <g transform="translate(284, 56)">
        <BetSectorLabel labelStyle={labelStyle} width="136" height="20" label={voisins} className={dlText} />
      </g>
    </g>
    <g id="index-1003" className={cx({ [highlight]: highlights[1003], })}>
      <path
        d="M423.3,100.3V31.4c0,0,0-0.1,0.1-0.1h16.4c19.2,0,35.4,15.3,35.5,34.6c0,9.6-3.8,18.2-10.1,24.5
            c-6.3,6.3-14.9,10-24.5,10L423.3,100.3L423.3,100.3z"
        className={dlBets}
      />
      <g transform="translate(425, 56)">
        <BetSectorLabel labelStyle={labelStyle} width="50" height="20" label={jeuZero} className={dlText} />
      </g>
    </g>
    <g id="index-1001" className={cx({ [highlight]: highlights[1001], })}>
      <polygon className={dlBets} points="144.8,31.3 283.3,31.3 283.3,100.3 195.7,100.3" />
      <g transform="translate(180, 56)">
        <BetSectorLabel labelStyle={labelStyle} width="104" height="20" label={orphelins} className={dlText} />
      </g>
    </g>
    <g id="index-1000" className={cx({ [highlight]: highlights[1000], })}>
      <path
        className={dlBets}
        d="M34.6,65.9c0-9.6,3.9-18.2,10.1-24.5c6.3-6.2,14.9-10.1,24.5-10.1h75.6l50.9,69H69.2
C50.1,100.3,34.6,85.1,34.6,65.9z"
      />
      <g transform="translate(40, 56)">
        <BetSectorLabel labelStyle={labelStyle} width="126" height="20" label={tiers} className={dlText} />
      </g>
    </g>
  </g>
);

SectorBets.propTypes = {
  onPointerDown: func,
  onTouchStart: func,
  onMouseEnter: func,
  onClick: func,
  highlights: object,
  locales: object,
};

SectorBets.defaultProps = {
  onPointerDown: () => {},
  onTouchStart: () => {},
  onMouseEnter: () => {},
  onClick: () => {},
  highlights: {},
  locales: {},
};

export default SectorBets;
