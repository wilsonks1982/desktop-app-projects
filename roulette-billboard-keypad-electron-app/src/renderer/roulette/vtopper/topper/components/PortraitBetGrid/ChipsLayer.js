import React, { PureComponent, } from 'react';
import { object, array, } from 'prop-types';
import { Amount, Chip, } from '../../../tykhe/primitives';
import { isEmpty, } from 'ramda';

import { chipsLayerClassName, gClassName, } from './style';

const getChip = (value, chips) => chips.reduce((acc, x) => (value < x.value ? acc : x), chips[0]);

export const SIZE_RATIO = 0.1594;

class ChipsLayer extends PureComponent {

  cache = {};

  static propTypes = {
    bets: object,
    chips: array,
    transforms: object,
    format: object,
  };

  // eslint-disable-next-line
  getChip = (value) => this.cache[value] || (this.cache[value] = getChip(value, this.props.chips));

  render() {
    return isEmpty(this.props.transforms) ? null : (
      <g className={chipsLayerClassName}>
        {Object.values(this.props.bets).map(({ value, index, valid, }) => {
          const [ x, y, ] = this.props.transforms[index].split(' ');
          const offset = (28 / 2) * SIZE_RATIO;
          return (
            <g
              key={index}
              transform={`translate(${x - offset} ${y - offset}) scale(${SIZE_RATIO} ${SIZE_RATIO})`}
              style={{ opacity: valid ? 1 : 0.25, }}
              className={gClassName}
            >
              <Amount values={{ betValue: { value, type: 'chip', }, }} format={this.props.format}>
                {({ betValue, }) => (
                  <Chip {...this.getChip(value)} value={betValue} size={120} data-e2e={`chip-${index}`} />
                )}
              </Amount>
            </g>
          );
        })}
      </g>
    );
  }

}

export default ChipsLayer;
