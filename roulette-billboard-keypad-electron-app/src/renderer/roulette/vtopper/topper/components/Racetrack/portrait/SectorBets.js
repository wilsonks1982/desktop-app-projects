import React from 'react';
import { func, object, } from 'prop-types';
import { cx, } from '@emotion/css';

import { BetSectorLabel, } from '../../../primitives';

import {
  dlText, dlStroke, dlBets, highlight,
} from '../style';

const labelStyle = {
  fontSize: 14,
};

/* eslint-disable max-len */
const SectorBets = ({ highlights, locales: { jeuZero, voisins, orphelins, tiers, }, ...rest }) => (
  <g id="center" {...rest}>
    <g id="lines">
      <path d="M33.9 215.4h92v1.5h-92zM33.9 82h92v1.5h-92z" className={dlStroke} />
      <path
        d="M26.6 322.8h106.6v1.5H26.6z"
        className={dlStroke}
        transform="matrix(.866 -.5001 .5001 .866 -151.0936 83.32)"
      />
    </g>
    <g id="index-1000" className={cx({ [highlight]: highlights[1000], })}>
      <path
        d="M122 298.9v117c0 20.7-17 37.3-37.6 37.3h-8.8c-20.7 0-37.6-16.6-37.6-37.3v-68.5l84-48.5z"
        className={dlBets}
      />
      <g transform="translate(36, 380)">
        <BetSectorLabel labelStyle={labelStyle} width="88" height="20" label={tiers} className={dlText} />
      </g>
    </g>
    <g id="index-1001" className={cx({ [highlight]: highlights[1001], })}>
      <path d="M122 216.2v82.7l-84 48.5V216.2z" className={dlBets} />
      <g transform="translate(36, 254)">
        <BetSectorLabel labelStyle={labelStyle} width="88" height="20" label={orphelins} className={dlText} />
      </g>
    </g>
    <g id="index-1002" className={cx({ [highlight]: highlights[1002], })}>
      <path d="M38 83.2h84v133H38z" className={dlBets} />
      <g transform="translate(36, 140)">
        <BetSectorLabel labelStyle={labelStyle} width="88" height="20" label={voisins} className={dlText} />
      </g>
    </g>
    <g id="index-1003" className={cx({ [highlight]: highlights[1003], })}>
      <path d="M122 69.7v13.5H38V69.7C38 49 55 32.2 75.6 32.2h8.8C105 32.2 122 49 122 69.7z" className={dlBets} />
      <g transform="translate(36, 60)">
        <BetSectorLabel labelStyle={labelStyle} width="88" height="20" label={jeuZero} className={dlText} />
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
