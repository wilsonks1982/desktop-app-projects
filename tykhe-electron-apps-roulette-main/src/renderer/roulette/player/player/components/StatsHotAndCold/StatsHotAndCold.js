import React from 'react';
import {
  array, oneOf, bool, func, object,
} from 'prop-types';
import { connect, } from 'react-redux';
import { cx, } from '@emotion/css';
import { applySpec, } from 'ramda';
import bowser from 'bowser';
import { Icon, Tooltip, } from '../../../tykhe/primitives';
import { useIntl, } from '../../../tykhe/bootstrap';

import hotIcon from '../../assets/icons/hot.svg';
import coldIcon from '../../assets/icons/cold.svg';

import betActions from '../../store/actions/bets';

import { hotAndColdNumbersSelector, selectedChipSelector, canBetOnStatisticsSelector, } from '../../store/selectors';
import { getNumberIndex, } from '../../util/betUtils';
import { Cell, } from '../../primitives';
import { Container, cellClassName, mobileCellClassName, } from './style';

import { BET_SOURCE_STATISTICS, HOT_AND_COLD_LABEL_MAP, } from '../../store/constants/analytics';

const COLORS = {
  hot: '#874d0f',
  cold: '#163d6b',
};

const ICONS = {
  hot: hotIcon,
  cold: coldIcon,
};

const isHandheld = bowser.mobile || bowser.tablet;

const StatsHotAndCold = ({ numbers, type, disabled, onClick, placeBets, canBet, selectedChip, ...props }) => {
  const { betOn, } = useIntl({ keys: { betOn: 'games_ui.bet_on', }, });

  const canPlaceBets = canBet && !isHandheld;

  const tooltipProps = canPlaceBets
    ? {
      tooltip: `${betOn} ${type}`,
      align: 'top',
      yOffset: 10,
    }
    : {};

  return (
    <Tooltip {...tooltipProps}>
      {({ targetRef, ...callbacks }) => (
        <Container
          innerRef={targetRef}
          {...props}
          {...callbacks}
          onClick={() => {
            canPlaceBets
                  && placeBets(
                    numbers.reduce((acc, curr) => {
                      const index = getNumberIndex(curr);

                      return {
                        ...acc,
                        [index]: {
                          index,
                          value: selectedChip.value,
                          source: BET_SOURCE_STATISTICS,
                          label: HOT_AND_COLD_LABEL_MAP[type],
                        },
                      };
                    }, {})
                  );
            onClick();
          }}
        >
          <Cell
            className={cx(cellClassName, {
              [mobileCellClassName]: isHandheld,
            })}
            style={{ background: COLORS[type], }}
            disabled={disabled}
          >
            <Icon svg={ICONS[type]} size={24} disabled={true} />
          </Cell>
          {numbers.map((number) => (
            <Cell
              disabled={disabled}
              key={number}
              color={Cell.getNumberColor(number)}
              className={cx(cellClassName, { [mobileCellClassName]: isHandheld, })}
            >
              {number}
            </Cell>
          ))}
        </Container>
      )}
    </Tooltip>
  );
};

StatsHotAndCold.propTypes = {
  numbers: array,
  disabled: bool,
  canBet: bool,
  type: oneOf([ 'hot', 'cold', ]),
  selectedChip: object,
  onClick: func,
  placeBets: func,
};

StatsHotAndCold.defaultProps = {
  onClick: () => {},
  placeBets: () => {},
};

const { simpleBet, } = betActions;

const mapStateToProps = applySpec({
  numbers: hotAndColdNumbersSelector,
  selectedChip: selectedChipSelector,
  canBet: canBetOnStatisticsSelector,
});

const mapDispatchToProps = {
  placeBets: simpleBet.add,
};

export default connect(
  mapStateToProps,
  mapDispatchToProps
)(StatsHotAndCold);
