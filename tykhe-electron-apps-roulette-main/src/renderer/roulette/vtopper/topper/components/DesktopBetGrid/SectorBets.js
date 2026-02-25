import React, { memo, } from 'react';
import { func, object, } from 'prop-types';
import { cx, } from '@emotion/css';

import { useIntl, } from '../../../tykhe/bootstrap';
import {
  dlText, dlSectorBlack, dlSectorRed, highlight,
} from './style';

import { BetSectorLabel, } from '../../primitives';
import { gridKeys, } from '../../constants/betLocaleKeys';

const SectorBets = memo(({ onMouseEnter, onClick, highlights, }) => {
  const { twoToOne, firstDozen, secondDozen, thirdDozen, firstHalf, secondHalf, even, odd, red, black, } = useIntl({
    keys: gridKeys,
  });

  return (
    <g>
      <g
        id="index-702"
        className={cx({ [highlight]: highlights[702], })}
        onMouseEnter={(e) => onMouseEnter(e, 702)}
        onClick={(e) => onClick(e, 702)}
        data-transform="607.1424 82.1424"
        transform="translate(598 76.8)"
      >
        <path d="M0,0h46v30.4c0,4.4-3.6,8-8,8h-38v-32.4z" className={dlSectorBlack} />
        <BetSectorLabel width="46" height="38.4" label={twoToOne} className={dlText} />
      </g>
      <g
        id="index-701"
        className={cx({ [highlight]: highlights[701], })}
        onMouseEnter={(e) => onMouseEnter(e, 701)}
        onClick={(e) => onClick(e, 701)}
        data-transform="607.1424 43.6156"
        transform="translate(598 38.4)"
      >
        <path d="M0,0h46v38.4h-46v-38.4z" className={dlSectorBlack} />
        <BetSectorLabel width="46" height="38.4" label={twoToOne} className={dlText} />
      </g>
      <g
        id="index-700"
        className={cx({ [highlight]: highlights[700], })}
        onMouseEnter={(e) => onMouseEnter(e, 700)}
        onClick={(e) => onClick(e, 700)}
        data-transform="607.1424 5.2156"
        transform="translate(598 0)"
      >
        <path d="M0,0h38c4.4,0,8,3.6,8,8v30.4h-46V0z" className={dlSectorBlack} />
        <BetSectorLabel width="46" height="38.4" label={twoToOne} className={dlText} />
      </g>
      <g
        id="index-800"
        className={cx({ [highlight]: highlights[800], })}
        onMouseEnter={(e) => onMouseEnter(e, 800)}
        onClick={(e) => onClick(e, 800)}
        data-transform="124.1571 120.5424"
        transform="translate(46 115.2)"
      >
        <path d="M0,0h184v38.4h-184v0z" className={dlSectorBlack} />
        <BetSectorLabel width="184" height="38" label={firstDozen} className={dlText} />
      </g>
      <g
        id="index-801"
        className={cx({ [highlight]: highlights[801], })}
        onMouseEnter={(e) => onMouseEnter(e, 801)}
        onClick={(e) => onClick(e, 801)}
        data-transform="308.1552 120.5424"
        transform="translate(230 115.2)"
      >
        <path d="M0,0h184v38.4h-184v0z" className={dlSectorBlack} />
        <BetSectorLabel width="184" height="38" label={secondDozen} className={dlText} />
      </g>
      <g
        id="index-802"
        className={cx({ [highlight]: highlights[802], })}
        onMouseEnter={(e) => onMouseEnter(e, 802)}
        onClick={(e) => onClick(e, 802)}
        data-transform="492.1534 120.5424"
        transform="translate(414 115.2)"
      >
        <path d="M0,0h184v38.4H0V0z" className={dlSectorBlack} />
        <BetSectorLabel width="184" height="38" label={thirdDozen} className={dlText} />
      </g>
      <g
        id="index-900"
        className={cx({ [highlight]: highlights[900], })}
        onMouseEnter={(e) => onMouseEnter(e, 900)}
        onClick={(e) => onClick(e, 900)}
        data-transform="78.1576 158.9424"
        transform="translate(46 153.6)"
      >
        <path d="M0,0h92v38.4h-84c-4.4,0-8-3.6-8-8v0z" className={dlSectorBlack} />
        <BetSectorLabel width="92" height="38.4" label={firstHalf} className={dlText} />
      </g>
      <g
        id="index-901"
        className={cx({ [highlight]: highlights[901], })}
        onMouseEnter={(e) => onMouseEnter(e, 901)}
        onClick={(e) => onClick(e, 901)}
        data-transform="170.1566 158.9424"
        transform="translate(138 153.6)"
      >
        <path d="M0,0h92v38.4h-92v-38.4z" className={dlSectorBlack} />
        <BetSectorLabel width="92" height="38.4" label={even} className={dlText} />
      </g>
      <g
        id="index-903"
        className={cx({ [highlight]: highlights[903], })}
        onMouseEnter={(e) => onMouseEnter(e, 903)}
        onClick={(e) => onClick(e, 903)}
        data-transform="262.1557 158.9424"
        transform="translate(230 153.6)"
      >
        <path className={dlSectorRed} d="M0,0h92v38.4h-92z" />
        <BetSectorLabel width="92" height="38.4" label={red} className={dlText} />
      </g>
      <g
        id="index-902"
        className={cx({ [highlight]: highlights[902], })}
        onMouseEnter={(e) => onMouseEnter(e, 902)}
        onClick={(e) => onClick(e, 902)}
        data-transform="354.1548 158.9424"
        transform="translate(322 153.6)"
      >
        <path className={dlSectorBlack} d="M0,0h92v38.4h-92z" />
        <BetSectorLabel width="92" height="38.4" label={black} className={dlText} />
      </g>
      <g
        id="index-904"
        className={cx({ [highlight]: highlights[904], })}
        onMouseEnter={(e) => onMouseEnter(e, 904)}
        onClick={(e) => onClick(e, 904)}
        data-transform="446.1539 158.9424"
        transform="translate(414 153.6)"
        width="92"
        height="38.4"
      >
        <path d="M0,0h92v38.4h-92v-38.4z" className={dlSectorBlack} />
        <BetSectorLabel width="92" height="38.4" label={odd} className={dlText} />
      </g>
      <g
        id="index-905"
        className={cx({ [highlight]: highlights[905], })}
        onMouseEnter={(e) => onMouseEnter(e, 905)}
        onClick={(e) => onClick(e, 905)}
        data-transform="538.153 158.9424"
        transform="translate(506 153.6)"
      >
        <path d="M0,0h92v30.8c0,4.4-3.6,8-8,8h-84v0z" className={dlSectorBlack} />
        <BetSectorLabel width="92" height="38.4" label={secondHalf} className={dlText} />
      </g>
    </g>
  );
});

SectorBets.propTypes = {
  onMouseEnter: func,
  onClick: func,
  highlights: object,
};

SectorBets.defaultProps = {
  onMouseEnter: () => {},
  onClick: () => {},
  highlights: {},
};

export default SectorBets;
