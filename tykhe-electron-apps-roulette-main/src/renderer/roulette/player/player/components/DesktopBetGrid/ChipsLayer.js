import React, { PureComponent, } from 'react';
import { object, array, } from 'prop-types';
import { Amount, Chip, } from '../../../tykhe/primitives';
import { isEmpty, } from 'ramda';

import { chipsLayerClassName, gClassName, } from './style';

const SIZE_RATIO = 0.3013;
const getChip = (value, chips) => chips.reduce((acc, x) => (value < x.value ? acc : x), chips[0]);

class ChipsLayer extends PureComponent {

  static propTypes = {
    bets: object,
    chips: array,
    transforms: object,
    format: object,
  };

  constructor(props) {
    super(props);

    this.getChip = (() => {
      const cache = {};

      // eslint-disable-next-line
      return (value) => cache[value] || (cache[value] = getChip(value, props.chips));
    })();
  }

  render() {
    return (
      !isEmpty(this.props.transforms) && (
        <g className={chipsLayerClassName}>
          {Object.values(this.props.bets).map(({ value, index, valid, }) => {
            const [ x, y, ] = this.props.transforms[index].split(' ');
            return (
              <g
                key={index}
                className={gClassName}
                transform={`translate(${x} ${y}) scale(${SIZE_RATIO} ${SIZE_RATIO})`}
              >
                <Amount values={{ betValue: { value, type: 'chip', }, }} format={this.props.format}>
                  {({ betValue, }) => (
                    <Chip
                      {...this.getChip(value)}
                      value={betValue}
                      size={92}
                      style={{ opacity: valid ? 1 : 0.25, }}
                      data-e2e={`chip-${index}`}
                    />
                  )}
                </Amount>
              </g>
            );
          })}
        </g>
      )
    );
  }

}

export default ChipsLayer;
