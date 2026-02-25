import React, { memo, } from 'react';
import {
  string, number, bool, object, node, oneOfType,
} from 'prop-types';
import bowser from 'bowser';
import { Tooltip, } from '../../../tykhe/primitives';
import { isNil, } from 'ramda';
import { cx, } from '@emotion/css';

import {
  PercentBarContainer, flippedPercentBar, mobilePercentBar, PercentBarLabel, PercentBarValue,
} from './style';

const isHandheld = bowser.mobile || bowser.tablet;

const additionalTooltipProps = {
  align: 'top',
  yOffset: -5,
};

const PercentBar = ({ label, value, flip, className, style, betOn, tooltipProps, ...props }) => (
  <Tooltip {...{
    tooltip: (
      <span>
        {betOn}
        {' '}
        <span dangerouslySetInnerHTML={{ __html: label, }} />
      </span>
    ),
    ...additionalTooltipProps,
  }}
  >
    {({ targetRef, ...callbacks }) => (
      <PercentBarContainer
        innerRef={targetRef}
        style={{ width: `${isNil(value) ? 50 : value}%`, ...style, }}
        className={cx({ [flippedPercentBar]: flip, [mobilePercentBar]: isHandheld, }, className)}
        {...props}
        {...callbacks}
      >
        <PercentBarLabel dangerouslySetInnerHTML={{ __html: label, }} />
        <PercentBarValue>
          {value || 0}
          %
        </PercentBarValue>
      </PercentBarContainer>
    )}
  </Tooltip>
);

const Label = ({ children, }) => (
  <PercentBarLabel>
    {children}
  </PercentBarLabel>
);

const Value = ({ children, }) => (
  <PercentBarValue>
    {children}
  </PercentBarValue>
);

PercentBar.propTypes = {
  label: oneOfType([ string, node, ]),
  value: number,
  style: object,
  flip: bool,
  betOn: string,
  tooltipProps: object,
};

PercentBar.defaultProps = {
  style: {},
};

PercentBar.Label = Label;
PercentBar.Value = Value;

export default memo(PercentBar);
