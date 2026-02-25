import React, { PureComponent, memo, } from 'react';
import {
  bool, oneOf, number as numberPT, object, func,
} from 'prop-types';
import { cx, } from '@emotion/css';

import { theme, } from '../../../tykhe/bootstrap';
import {
  section, redSection, blackSection, greenSection, indicator, text, box, border,
} from './style';

const { palette, } = theme;

class WheelSection extends PureComponent {

  state = { mounted: false, };

  componentDidMount() {
    this.setState({ mounted: true, });
  }

  render() {
    const {
      index,
      isHandheld,
      style,
      number,
      color,
      percent,
      count,
      onMouseEnter,
      onClick,
      active = {},
      width,
    } = this.props;
    const onHover = (e) => onMouseEnter(e, { number, percent, count, });
    return (
      <g
        className={cx(
          {
            [redSection]: color === 'RED',
            [blackSection]: color === 'BLACK',
            [greenSection]: color === 'GREEN',
            active: false,
          },
          section
        )}
        {...(isHandheld
          ? { onMouseEnter: onHover, }
          : {
            onClick: (e) => {
              onHover(e);
              onClick(e);
            },
          })}
        style={{
          ...style,
          ...(this.state.mounted && { transform: `rotate(${width * (index + 1)}deg) translate(0, 7px)`, }),
        }}
      >
        <path
          id="slice"
          d="M149.88,150.36,161.71,1.63a130.86,130.86,0,0,0-23.42,0Z"
          style={{ fill: palette.primary, }}
        />
        <path  d="M139.88,22a112.63,112.63,0,0,1,20.2,0l1.63-20.43a130.86,130.86,0,0,0-23.42,0" />
        <g style={{ clipPath: 'url(#a)', }}>
          <path
            d="M150,125.56c.62,0,1.23,0,1.84.09l8.24-103.59a112.63,112.63,0,0,0-20.2,0L148,125.66C148.63,
        125.61,149.31,125.56,150,125.56Z"
            id="indicator"
            className={indicator}
            style={{
              transform: `scaleY(${percent / 100})`,
            }}
          />
          <path
            d="M149.88,150.36l10.2-128.3a112.63,112.63,0,0,0-20.2,0Z"
            style={{ fill: 'url(#c)', mixBlendMode: 'multiply', }}
          />
        </g>
        <path
          id={`border-${number}`}
          className={border}
          d="M161.76.9c-4.65-.37-8.31-.54-11.85-.54s-7.09.16-11.67.52l0,.73,11.59,148.75L161.71,
      1.63ZM149.89,141.07,140.67,22.72a110.38,110.38,0,0,1,18.63,0Zm9.52-119.8a113,113,0,0,0-18.85,
      0l-1.48-19c4.2-.31,7.57-.46,10.83-.46s6.74.15,11,.48Z"
        />
        <text className={text} textAnchor="middle" x="50%" transform="translate(0 16)">
          {number === 37 ? '00' : number}
        </text>
      </g>
    );
  }

}

WheelSection.propTypes = {
  index: numberPT,
  isHandheld: bool,
  style: object,
  active: object,
  number: numberPT,
  width: numberPT,
  color: oneOf([ 'GREEN', 'RED', 'BLACK', ]),
  percent: numberPT,
  count: numberPT,
  onMouseEnter: func,
  onClick: func,
};

WheelSection.defaultProps = {
  width: 360 / 37,
  onClick: () => {},
};

export default memo(WheelSection);
