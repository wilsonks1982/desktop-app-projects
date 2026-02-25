import React, {
  memo, Fragment, useRef, useState, useMemo, useEffect, useCallback, useContext,
} from 'react';
import {
  object, array, number, func, bool, oneOf, string,
} from 'prop-types';
import { cx, } from '@emotion/css';
import { connect, } from 'react-redux';
import { applySpec, isEmpty, } from 'ramda';

import { GAME_RESULT, } from '../../../tykhe/constants/es';

import { getMatches, } from './utils';

import betActions from '../../store/actions/bets';
import {
  currentBetsSelector,
  chipsSelector,
  formatSelector,
  selectedChipSelector,
  idleGameBoardSelector,
  winningNumberSelector,
  roundStatusSelector,
  isAmericanRouletteSelector,
} from '../../store/selectors';

import { HighlightsContext, } from '../../views/GameBoard/contexts';
import ChipsLayer from './ChipsLayer';
import StraightBets from './StraightBets';
import SplitBets from './SplitBets';
import SectorBets from './SectorBets';

import {
  Container, inactiveContainer, grid, rotateX, Dolly, gClassName,
} from './style';

const SIZE_RATIO = 0.3013;

const DesktopBetGrid = memo(
  ({
    idle,
    forceIdle,
    bets,
    chips,
    format,
    winningNumber,
    roundStatus,
    className,
    onContainerClick,
    id,
    american,
    selectedChip,
    onClick,
  }) => {
    const svg = useRef(null);
    const [ transforms, setTransforms, ] = useState([]);
    const { highlights, setHighlights, } = useContext(HighlightsContext);

    useEffect(() => {
      setTransforms(
        [ ...svg.current.querySelectorAll('[id*=index-]'), ].reduce(
          (acc, x) => ({
            ...acc,
            [x.id.replace('index-', '')]: x.dataset.transform,
          }),
          {}
        )
      );
    }, []);

    const onMouseEnter = useCallback(
      (e, index) => {
        const matches = getMatches(`index-${index}`);

        setHighlights(matches.reduce((acc, x) => ({ ...acc, [x]: true, }), {}));
      },
      [ setHighlights, ]
    );

    const onMouseLeave = useCallback(() => setHighlights({}), [ setHighlights, ]);

    const handleClick = useCallback(
      (e, index) => {
        onClick(index, selectedChip.value);
      },
      [ selectedChip.value, onClick, ]
    );

    const [ x, y, ] = useMemo(() => (transforms[100 + winningNumber] || '0 0').split(' '), [
      winningNumber,
      transforms,
    ]);

    return (
      <Container className={cx({ [inactiveContainer]: idle, }, className)} id={id} onClick={onContainerClick}>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 644 192"
          width="100%"
          height="100%"
          onMouseLeave={onMouseLeave}
          ref={svg}
          className={cx(grid, { [rotateX]: idle || forceIdle, })}
        >
          <StraightBets
            american={american}
            onMouseEnter={onMouseEnter}
            onClick={handleClick}
            highlights={highlights}
          />
          <SectorBets {...{ highlights, onMouseEnter, }} onClick={handleClick} />
          <SplitBets american={american} onMouseEnter={onMouseEnter} onClick={handleClick} />
          {!isEmpty(transforms) && (
            <Fragment>
              <ChipsLayer {...{ bets, chips, format, transforms, }} />
              <foreignObject
                className={gClassName}
                transform={`translate(${x} ${y}) scale(${SIZE_RATIO} ${SIZE_RATIO})`}
                width="92"
                height="92"
              >
                <Dolly style={{ opacity: roundStatus === GAME_RESULT ? 1 : 0, }} />
              </foreignObject>
            </Fragment>
          )}
        </svg>
      </Container>
    );
  }
);

DesktopBetGrid.propTypes = {
  bets: object,
  chips: array,
  winningNumber: number,
  format: object,
  onMouseEnter: func,
  onMouseLeave: func,
  onClick: func,
  onContainerClick: func,
  selectedChip: object.isRequired,
  idle: bool,
  forceIdle: bool,
  disabled: bool,
  roundStatus: string,
  orientation: oneOf([ 'desktop', 'landscape', 'portrait', ]),
  american: bool,
};

DesktopBetGrid.defaultProps = {
  bets: {},
  chips: [],
  format: {},
  onMouseEnter: () => {},
  onMouseLeave: () => {},
  onClick: () => {},
  onContainerClick: () => {},
};

const mapStateToProps = applySpec({
  bets: currentBetsSelector,
  chips: chipsSelector,
  format: formatSelector,
  selectedChip: selectedChipSelector,
  idle: idleGameBoardSelector,
  winningNumber: winningNumberSelector,
  roundStatus: roundStatusSelector,
  american: isAmericanRouletteSelector,
});

const { simpleBet, } = betActions;
const mapDispatchToProps = {
  onClick: (index, value) => simpleBet.add({ [index]: { index, value, }, }),
};

export default connect(mapStateToProps, mapDispatchToProps)(DesktopBetGrid);
