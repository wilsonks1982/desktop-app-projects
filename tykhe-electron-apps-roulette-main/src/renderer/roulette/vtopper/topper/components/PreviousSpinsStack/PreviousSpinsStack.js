import React, { memo, } from 'react';
import {
  object, arrayOf, number, oneOf, bool, func,
} from 'prop-types';
import bowser from 'bowser';
import { connect, } from 'react-redux';
import { cx, } from '@emotion/css';
import { applySpec, } from 'ramda';

import { theme, } from '../../../tykhe/bootstrap';
import statisticsActions from '../../store/actions/statistics';
import { statisticsActiveNumberSelector, previousSpinsStackSelector, } from '../../store/selectors';
import { getNumberIndex, } from '../../util/betUtils';
import { Cell, } from '../../primitives';
import { Container, cellClassName, desktopClassName, } from './style';
import { SIZES, MARGINS, } from './constants';

const isHandheld = bowser.mobile || bowser.tablet;

const { palette, } = theme;

function PreviousSpinsStack({
  onCellClick,
  spins,
  cellSize,
  highlightCellSize,
  orientation,
  disabled,
  className,
  activeNumber,
  setActive,
  ...props
}) {
  return (
    <Container
      {...props}
      className={cx({ [desktopClassName]: !isHandheld, }, className)}
      data-name="previous-spins-stack"
      onMouseLeave={() => setActive({ activeNumber: null, })}
    >
      {spins.map(({ WinningNumber, roundId, }, idx) => (
        <Cell
          key={roundId}
          data-name={`cell-${WinningNumber}`}
          size={idx ? cellSize : highlightCellSize}
          fontSize={idx ? `48px` : `88px`}
          color={Cell.getNumberColor(WinningNumber)}
          className={cellClassName}
          active={true}
          disabled={disabled}
          onMouseEnter={() => setActive({ activeNumber: WinningNumber, })}
          onClick={() => {
            setActive({ activeNumber: WinningNumber, });
            onCellClick(getNumberIndex(WinningNumber));
          }}
          style={{
            margin: `4px`,
            alignSelf: !idx &&  `center`,
            // border: !idx && `1px solid ${palette.highlight}`,
          }}
        >
          {WinningNumber}
        </Cell>
      ))}
    </Container>
  );
}


PreviousSpinsStack.propTypes = {
  spins: arrayOf(object),
  cellSize: number,
  highlightCellSize: number,
  disabled: bool,
  orientation: oneOf([ 'landscape', 'portrait', ]),
  onCellClick: func,
  activeNumber: number,
  setActive: func,
};

PreviousSpinsStack.defaultProps = {
  spins: [],
  cellSize: SIZES.DESKTOP,
  highlightCellSize: SIZES.DESKTOP_HIGHLIGHT,
  orientation: 'landscape',
  onCellClick: () => {},
};

const mapStateToProps = applySpec({
  spins: previousSpinsStackSelector,
  activeNumber: statisticsActiveNumberSelector,
});

const mapDispatchToProps = {
  setActive: statisticsActions.statistics.set,
};

export default connect(
  mapStateToProps,
  mapDispatchToProps
)(memo(PreviousSpinsStack));
