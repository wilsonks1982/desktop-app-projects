import React, { useState, useMemo, } from 'react';
import {
  array, number, bool, func,
} from 'prop-types';
import { connect, } from 'react-redux';
import { applySpec, clamp, slice, } from 'ramda';

import { Scrollable, ToggleSelect, } from '../../../tykhe/primitives';
import { useIntl, } from '../../../tykhe/bootstrap';

import statisticsActions from '../../store/actions/statistics';
import { lastSpinsSelector, statisticsActiveNumberSelector, } from '../../store/selectors';
import { Cell, } from '../../primitives';
import {
  Container, ToggleSelectContainer, toggleSelectClassName, CellList, cellClassName,
} from './style';
import arrowLeftIcon from '../../assets/icons/arrow-left.svg';
import arrowRightIcon from '../../assets/icons/arrow-right.svg';

const INCREMENTS = [ 25, 50, 100, 500, ];

const getListIntlKeys = (spins) => {
  const count = spins.length;
  let capped = false;

  return INCREMENTS.reduce(
    (acc, x, i) => {
      if (!capped) {
        const value = clamp(0, count, x);
        acc.keys[x] = `roulette_ui.last_${x}_spins`;
        acc.sizes[i] = value;

        capped = x >= count;
        if (capped) {
          acc.variables[x] = value;
        }
      }

      return acc;
    },
    { keys: {}, variables: {}, sizes: {}, }
  );
};

// eslint-disable-next-line
const cellRenderer = ({ WinningNumber, roundId, activeNumber, setActive, disabled }) => {
  return (
    <Cell
      key={roundId}
      color={Cell.getNumberColor(WinningNumber)}
      className={cellClassName}
      active={WinningNumber === activeNumber}
      disabled={disabled}
      onMouseEnter={() => setActive({ activeNumber: WinningNumber, })}
      onClick={() => {
        setActive({ activeNumber: WinningNumber, });
      }}
    >
      {WinningNumber}
    </Cell>
  );
};

const LastSpins = ({ lastSpins, offset, disabled, activeNumber, setActive, }) => {
  const { keys, variables, sizes, } = useMemo(() => getListIntlKeys(lastSpins), [ lastSpins, ]);
  const locales = useIntl({ keys, variables, });
  const spins = useMemo(() => slice(offset, Math.Infinity, lastSpins), [ offset, lastSpins, ]);
  const localizedList = useMemo(() => Object.values(locales), [ locales, ]);

  const [ size, setSize, ] = useState(sizes[localizedList.length - 1]);

  return (
    <Container data-name="last-spins-container">
      <ToggleSelectContainer>
        <ToggleSelect
          list={localizedList}
          leftIcon={arrowLeftIcon}
          rightIcon={arrowRightIcon}
          className={toggleSelectClassName}
          defaultActive={localizedList.length - 1}
          onToggle={(idx) => setSize(sizes[idx])}
        />
      </ToggleSelectContainer>
      <CellList
        data-name="cell-list"
        onMouseLeave={() => {
          setActive({ activeNumber: null, });
        }}
      >
        <Scrollable>
          {spins
            .slice(0, size - offset)
            .map((spin) => cellRenderer({ ...spin, disabled, activeNumber, setActive, }))}
        </Scrollable>
      </CellList>
    </Container>
  );
};

LastSpins.propTypes = {
  lastSpins: array,
  offset: number,
  disabled: bool,
  activeNumber: number,
  setActive: func,
};

LastSpins.defaultProps = {
  lastSpins: [],
  offset: 0,
};

const mapStateToProps = applySpec({
  lastSpins: lastSpinsSelector,
  activeNumber: statisticsActiveNumberSelector,
});

const mapDispatchToProps = {
  setActive: statisticsActions.statistics.set,
};

export default connect(mapStateToProps, mapDispatchToProps)(LastSpins);
