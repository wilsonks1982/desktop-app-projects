import React, {
  useContext, useEffect, useRef, useCallback,
} from 'react';
import {
  object, array, number, func, bool, oneOf, string,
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
  Container, inactiveContainer, Dolly, gClassName,
} from './style';

export const SIZE_RATIO = 0.1594;

/** Chip transforms should only be retrieved once since they don't change dynamically * */
let transforms = {};

const PortraitBetGrid = (props) => {
  const svgRef = useRef(null);
  const {
    idle,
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
    selectedChip,
    onClick,
  } = props;
  const { highlights, setHighlights, } = useContext(HighlightsContext);
  useEffect(() => {
    if (!isEmpty(transforms)) return;

    transforms = [ ...svgRef.current.querySelectorAll('[id*=index-]'), ].reduce(
      (acc, x) => ({
        ...acc,
        [x.id.replace('index-', '')]: x.dataset.transform,
      }),
      {}
    );
  }, []);

  const onPointerDown = useCallback((e) => {
    if (disabled) return;

    const index = getBetIndex(e);

    const matches = getMatches(`index-${index}`);

    setHighlights(matches.reduce((acc, x) => ({ ...acc, [x]: true, }), {}));
  }, [ disabled, setHighlights, ]);

  const onTouchStart = onPointerDown;

  const onTouchEnd = useCallback(() => {
    setHighlights({});
  }, [ setHighlights, ]);

  const handleOnClick = useCallback((e) => {
    if (disabled) return;

    const index = getBetIndex(e);

    onClick(index, selectedChip.value);
  }, [ onClick, selectedChip.value, disabled, ]);

  const [ x, y, ] = (transforms[100 + winningNumber] || '0 0').split(' ');
  const offset = (28 / 2) * SIZE_RATIO;

  return (
    <Container
      className={cx({ [inactiveContainer]: idle, }, className)}
      id={id}
      onClick={onContainerClick}
      onTouchEnd={onTouchEnd}
    >
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 212 391.9" width="100%" height="100%" ref={svgRef}>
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
          onPointerDown={onPointerDown}
          onTouchStart={onTouchStart}
          highlights={highlights}
        />
        <SplitBets
          american={american}
          onClick={handleOnClick}
          onPointerDown={onPointerDown}
          onTouchStart={onTouchStart}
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

PortraitBetGrid.propTypes = {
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
  american: bool,
  locales: object,
};

PortraitBetGrid.defaultProps = {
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
)(PortraitBetGrid);
