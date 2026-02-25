import { BoardToggleContext, useIntl, } from '../../../tykhe/bootstrap';
import { Button, } from '../../../tykhe/primitives';
import { bool, func, number, } from 'prop-types';
import React, { useContext, } from 'react';
import { DEFAULT_NEIGHBOURS, } from './constants';
import {
  buttonClassName, Cell, desktopClassName, mobileClassName, neighboursClassName, Row, Wrapper,
} from './style';

const NeighboursSelector = ({ nrOfNeighbours, increment, decrement, showLabel, }) => {
  const { toggled, } = useContext(BoardToggleContext);
  const { neighbours, } = useIntl({ keys: { neighbours: 'roulette_ui.neighbours', }, });

  return (
    <Wrapper className={showLabel ? desktopClassName : mobileClassName}>
      {showLabel && (
        <Row>
          {neighbours}
        </Row>
      )}
      <Row>
        <Button onClick={decrement} tabIndex={toggled ? -1 : 0} className={buttonClassName} label="-" />
        <Cell className={neighboursClassName}>
          {nrOfNeighbours}
        </Cell>
        <Button onClick={increment} tabIndex={toggled ? -1 : 0} className={buttonClassName} label="+" />
      </Row>
    </Wrapper>
  );
};

NeighboursSelector.propTypes = {
  nrOfNeighbours: number,
  increment: func,
  decrement: func,
  showLabel: bool,
};

NeighboursSelector.defaultProps = {
  nrOfNeighbours: DEFAULT_NEIGHBOURS,
};

export default NeighboursSelector;
