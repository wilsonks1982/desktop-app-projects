import React, { PureComponent, } from 'react';
import { func, object, } from 'prop-types';
import { cx, } from '@emotion/css';

import {
  dlText, dlSectorBlack, dlSectorRed, highlight,
} from './style';

import { BetSectorLabel, } from '../../primitives';

const labelStyle = {
  fontSize: 12,
};

const columnStyle = {
  wordBreak: 'break-all',
  whiteSpace: 'pre-line',
  textAlign: 'center',
  width: 10,
  fontSize: 10,
  lineHeight: 0.9,
};

const dozensStyle = {
  ...columnStyle,
  width: 16,
  lineHeight: 'unset',
};

const halvesStyle = {
  ...columnStyle,
  wordBreak: 'break-word',
  width: 16,
  lineHeight: 1,
};

class SectorBets extends PureComponent {

  static propTypes = {
    onPointerDown: func,
    onTouchStart: func,
    onClick: func,
    highlights: object,
    locales: object,
  };

  static defaultProps = {
    onPointerDown: () => {},
    onTouchStart: () => {},
    onClick: () => {},
    highlights: {},
  };

  render() {
    /* eslint-disable max-len */
    const { onPointerDown, onClick, onTouchStart, highlights, locales, } = this.props;
    const { twoToOne, firstDozen, secondDozen, thirdDozen, firstHalf, secondHalf, even, odd, red, black, } = locales;

    return (
      <g onClick={onClick} onTouchStart={onTouchStart} onPointerDown={onPointerDown}>
        <g
          id="index-702"
          className={cx({ [highlight]: highlights[702], })}
          data-transform="74.6667 370.6667"
          transform="translate(56 364)"
        >
          <path d="M0,0v22c 0 0 0 3.3 6 6 h 46 v-28z" className={dlSectorBlack} />
          <BetSectorLabel labelStyle={labelStyle} width="52" height="28" label={twoToOne} className={dlText} />
        </g>
        <g
          id="index-701"
          className={cx({ [highlight]: highlights[701], })}
          data-transform="126.6667 370.6667"
          transform="translate(108, 364)"
        >
          <rect x="0" y="0" width="52" height="28" className={dlSectorBlack} />
          <BetSectorLabel labelStyle={labelStyle} width="52" height="28" label={twoToOne} className={dlText} />
        </g>
        <g
          id="index-700"
          className={cx({ [highlight]: highlights[700], })}
          data-transform="178.6667 370.6667"
          transform="translate(160 364)"
        >
          <path d="M0,0v28h46c-6,0,6,0,6,-6v-22z" className={dlSectorBlack} />
          <BetSectorLabel labelStyle={labelStyle} width="52" height="28" label={twoToOne} className={dlText} />
        </g>
        <g
          id="index-800"
          className={cx({ [highlight]: highlights[800], })}
          data-transform="34.6667 76.6667"
          transform="translate(28, 28)"
        >
          <rect x="0" y="0" width="28" height="112" className={dlSectorBlack} />
          <BetSectorLabel labelStyle={dozensStyle} width="28" height="112" label={firstDozen} className={dlText} />
        </g>
        <g
          id="index-801"
          className={cx({ [highlight]: highlights[801], })}
          data-transform="34.6667 188.6667"
          transform="translate(28 140)"
        >
          <rect x="0" y="0" width="28" height="112" className={dlSectorBlack} />
          <BetSectorLabel labelStyle={dozensStyle} width="28" height="112" label={secondDozen} className={dlText} />
        </g>
        <g
          id="index-802"
          className={cx({ [highlight]: highlights[802], })}
          data-transform="34.6667 300.6667"
          transform="translate(28 252)"
        >
          <rect x="0" y="0" width="28" height="112" className={dlSectorBlack} />
          <BetSectorLabel labelStyle={dozensStyle} width="28" height="112" label={thirdDozen} className={dlText} />
        </g>
        <g
          id="index-900"
          className={cx({ [highlight]: highlights[900], })}
          data-transform="6.6667 48.6667"
          transform="translate(0 28)"
        >
          <path d="M0,6c0-3.3,2.7-6,6-6 h22 v56 h-28 z" className={dlSectorBlack} />
          <BetSectorLabel labelStyle={halvesStyle} width="28" height="56" label={firstHalf} className={dlText} />
        </g>
        <g
          id="index-901"
          className={cx({ [highlight]: highlights[901], })}
          data-transform="6.6667 104.6667"
          transform="translate(0 84)"
        >
          <rect x="0" y="0" width="28" height="56" className={dlSectorBlack} />
          <BetSectorLabel labelStyle={columnStyle} width="28" height="56" label={even} className={dlText} />
        </g>
        <g
          id="index-902"
          className={cx({ [highlight]: highlights[902], })}
          data-transform="6.6667 216.6667"
          transform="translate(0 196)"
        >
          <rect x="0" y="0" width="28" height="56" className={dlSectorBlack} />
          <BetSectorLabel labelStyle={columnStyle} width="28" height="56" label={black} className={dlText} />
        </g>
        <g
          id="index-903"
          className={cx({ [highlight]: highlights[903], })}
          data-transform="6.6667 160.6667"
          transform="translate(0 140)"
        >
          <rect x="0" y="0" width="28" height="56" className={dlSectorRed} />
          <BetSectorLabel labelStyle={columnStyle} width="28" height="56" label={red} className={dlText} />
        </g>
        <g
          id="index-904"
          className={cx({ [highlight]: highlights[904], })}
          data-transform="6.6667 272.6667"
          transform="translate(0 252)"
        >
          <rect x="0" y="0" width="28" height="56" className={dlSectorBlack} />
          <BetSectorLabel labelStyle={columnStyle} width="28" height="56" label={odd} className={dlText} />
        </g>
        <g
          id="index-905"
          className={cx({ [highlight]: highlights[905], })}
          data-transform="6.6667 328.6667"
          transform="translate(0 308)"
        >
          <path d="M0,0 h 28 v 56 h -22 A 6 6 0 0 1 0 50 z" className={dlSectorBlack} />
          <BetSectorLabel labelStyle={halvesStyle} width="28" height="56" label={secondHalf} className={dlText} />
        </g>
      </g>
    );
  }

}

export default SectorBets;
