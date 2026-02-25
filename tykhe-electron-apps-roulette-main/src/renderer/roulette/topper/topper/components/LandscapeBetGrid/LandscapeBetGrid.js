import React, {
  useRef, useEffect, useCallback, useContext,
} from 'react';
import {
  object, number, func, bool, oneOf, string, array,
} from 'prop-types';
import { cx, } from '@emotion/css';
import { connect, } from 'react-redux';
import { applySpec, isEmpty, } from 'ramda';

import { GAME_RESULT, } from '../../../tykhe/constants/es';

import { getMatches, getBetIndex, } from '../BetGrid/utils';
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
import SectorBets from './SectorBets';
import SplitBets from './SplitBets';

import {
  Container, inactiveContainer, grid, rotateX, Dolly, gClassName,
} from './style';

export const SIZE_RATIO = 0.1594;

/** Chip transforms should only be retrieved once since they don't change dynamically * */
let transforms = {};

const LandscapeBetGrid = (props) => {
  const {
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
    locales,
    disabled,
    onClick,
    selectedChip,
  } = props;
  const [ x, y, ] = (transforms[100 + winningNumber] || '0 0').split(' ');
  const offset = (28 / 2) * SIZE_RATIO;
  const svgRef = useRef(null);
  const { highlights, setHighlights, } = useContext(HighlightsContext);

  useEffect(() => {
    if (!isEmpty(transforms)) return;

    transforms = [ ...svgRef.current.querySelectorAll('[id*=index-]'), ].reduce(
      (acc, _x) => ({
        ...acc,
        [_x.id.replace('index-', '')]: _x.dataset.transform,
      }),
      {}
    );
  }, []);

  const onPointerDown = useCallback((e) => {
    if (disabled) return;

    const index = getBetIndex(e);
    const matches = getMatches(`index-${index}`);

    setHighlights(matches.reduce((acc, _x) => ({ ...acc, [_x]: true, }), {}));
  }, [ setHighlights, disabled, ]);

  const onTouchStart = onPointerDown;

  const onTouchEnd = useCallback(() => {
    setHighlights({});
  }, [ setHighlights, ]);

  const handleOnClick = useCallback((e) => {
    if (disabled) return;

    const index = getBetIndex(e);

    onClick(index, selectedChip.value);
  }, [ onClick, selectedChip.value, disabled, ]);

  return (
    <Container
      className={cx({ [inactiveContainer]: idle, }, className)}
      id={id}
      onClick={onContainerClick}
      onTouchEnd={onTouchEnd}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 505.1 176.8"
        width="100%"
        height="100%"
        ref={svgRef}
        className={cx(grid, { [rotateX]: idle || forceIdle, })}
      >
        <StraightBets
          american={american}
          onClick={handleOnClick}
          onPointerDown={onPointerDown}
          onTouchStart={onTouchStart}
          highlights={highlights}
        />
        <SectorBets
          locales={locales}
          onClick={handleOnClick}
          onTouchStart={onTouchStart}
          onPointerDown={onPointerDown}
          highlights={highlights}
        />
        <SplitBets
          american={american}
          onClick={handleOnClick}
          onTouchStart={onTouchStart}
          onPointerDown={onPointerDown}
        />
        <ChipsLayer {...{ bets, chips, format, transforms, }} />
        <foreignObject
          className={gClassName}
          transform={`translate(${x - offset} ${y - offset}) scale(${SIZE_RATIO} ${SIZE_RATIO})`}
          width={120}
          height={120}
        >
          <Dolly style={{ opacity: roundStatus === GAME_RESULT ? 1 : 0, }} />
        </foreignObject>
      </svg>
    </Container>
  );
};

LandscapeBetGrid.propTypes = {
  bets: object,
  chips: array,
  winningNumber: number,
  format: object,
  onClick: func,
  onContainerClick: func,
  selectedChip: object.isRequired,
  idle: bool,
  forceIdle: bool,
  disabled: bool,
  roundStatus: string,
  orientation: oneOf([ 'desktop', 'landscape', 'portrait', ]),
  highlights: object,
  setHighlights: func,
  american: bool,
  locales: object,
};

LandscapeBetGrid.defaultProps = {
  bets: {},
  chips: [],
  format: {},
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

export default connect(
  mapStateToProps,
  mapDispatchToProps
)(LandscapeBetGrid);
