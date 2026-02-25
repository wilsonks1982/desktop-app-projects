import React, { Fragment, memo, } from 'react';
import { array, bool, } from 'prop-types';
import { cx, } from '@emotion/css';
import bowser from 'bowser';

import PercentBar from './PercentBar';

import { PercentSliderDiff, mobilePercentSliderDiff, percentBarNoDiff, } from './style';

const isHandheld = bowser.mobile || bowser.tablet;

const winnerStyle = (a, b) => {
  const isWinner = a.value > b.value;
  return isWinner
    ? {
      background: 'rgba(255, 255, 255, 0.05)',
    }
    : {};
};

const PercentSlider = ({ items: [ left, right, ], noDiff, }) => (
  <Fragment>
    <PercentBar
      {...{
        ...left,
        style: { ...winnerStyle(left, right), ...left.style, },
        ...(noDiff && { className: percentBarNoDiff, }),
      }}
    />
    {!!(100 - (left.value + right.value)) && !noDiff && (
      <PercentSliderDiff
        style={{ width: `${100 - (left.value + right.value)}%`, }}
        className={cx({ [mobilePercentSliderDiff]: isHandheld, })}
      />
    )}
    <PercentBar
      {...{
        ...right,
        flip: true,
        style: { ...winnerStyle(right, left), ...right.style, },
        ...(noDiff && { className: percentBarNoDiff, }),
      }}
    />
  </Fragment>
);

PercentSlider.propTypes = {
  items: array,
  noDiff: bool,
};

export default memo(PercentSlider);
