import React, {
  Suspense, lazy, useState, useEffect, useRef, useCallback, useMemo, useContext,
} from 'react';
import {
  func, object, bool, array, string,
} from 'prop-types';
import {
  values, min, pick, flatten, isEmpty, path, equals,
} from 'ramda';
import { Metrics, Amount, Chip, } from '../../../tykhe/primitives';
import bowser from 'bowser';

import { useIntl, } from '../../../tykhe/bootstrap';
import { ls, } from '../../../tykhe/utils';
import { cx, } from '@emotion/css';

import { getMatches, getBetIndex, } from '../BetGrid/utils';
import {
  getFrenchBetTotal, isGroupBet, getFrenchBets, getNeighborBets, buildNeighborBetIndex,
} from './utils';

import { HighlightsContext, } from '../../views/GameBoard/contexts';

import * as assets from './assets';

import {
  Container, StyledRacetrack, idleClassName, mobileContainerClassName, mobileRacetrack,
} from './style';

import { DEFAULT_NEIGHBOURS, NEIGHBOURS_NUMBER_KEY, } from './constants';
import NeighboursSelector from './NeighboursSelector';
import { racetrackKeys, } from '../../constants/betLocaleKeys';

const LandscapeRacetrack = lazy(() => import('./landscape/LandscapeRacetrack'));
// const AmericanLandscapeRacetrack = lazy(() => import('./landscape/AmericanLandscapeRacetrack'));
const AmericanLandscapeRacetrack = lazy(() => Promise.resolve({ default: () => null, }));
const PortraitRacetrack = lazy(() => import('./portrait/PortraitRacetrack'));
// const AmericanPortraitRacetrack = lazy(() => import('./portrait/AmericanPortraitRacetrack'));
const AmericanPortraitRacetrack = lazy(() => Promise.resolve({ default: () => null, }));

const racetrackComponents = {
  landscape: LandscapeRacetrack,
  portrait: PortraitRacetrack,
  american: {
    landscape: AmericanLandscapeRacetrack,
    portrait: AmericanPortraitRacetrack,
  },
};

const isHandheld = bowser.tablet || bowser.mobile;

const useForceUpdate = () => useState()[1];

const Racetrack = ({
  onClick,
  selectedChip,
  disabled,
  american,
  chips,
  frenchBets,
  format,
  bets,
  idle,
  style,
  className,
}) => {
  const forceUpdate = useForceUpdate();
  const didMountRef = useRef(null);

  const racetrack = useRef(null);
  const racetrackWrapper = useRef(null);
  const chipsCache = useRef({});
  const neighborChipsCache = useRef({});

  const { highlights: parentHighlights, setHighlights: setParentHighlights, } = useContext(HighlightsContext);

  const [ err, localNrOfNeighbours, ] = ls.get(NEIGHBOURS_NUMBER_KEY);

  const [ highlights, setHighlights, ] = useState({});
  const [ nrOfNeighbours, setNrOfNeighbours, ] = useState(err ? DEFAULT_NEIGHBOURS : localNrOfNeighbours);

  const clearCache = useCallback(() => {
    neighborChipsCache.current = {};
  }, []);

  const onRacetrackMount = useCallback(
    () => {
      forceUpdate();
    },
    [ forceUpdate, ]
  );

  const handleOnClick = useCallback(
    (e) => {
      if (disabled) return;

      let index = getBetIndex(e);

      if (index == null) return;

      // If it's not a group bet, build the neighbor bet index
      if (!isGroupBet(index)) {
        index = buildNeighborBetIndex({ index, nrOfNeighbours, });
      }

      onClick(index, selectedChip.value);
    },
    [ nrOfNeighbours, selectedChip.value, disabled, onClick, ]
  );

  const onTouchEnd = useCallback(
    () => {
      setHighlights({});
      setParentHighlights({});
    },
    [ setParentHighlights, ]
  );

  const onMouseEnter = useCallback(
    (e) => {
      if (disabled) return;
      let matches = [];

      const index = getBetIndex(e);

      if (isGroupBet(index)) {
        matches = flatten(getFrenchBets(index).map((cell) => getMatches(`index-${cell}`))).concat(index);
      } else {
        matches = getNeighborBets({ index, american, nrOfNeighbours, });
      }

      const newHighlights = matches.reduce((acc, x) => ({ ...acc, [x]: true, }), {});

      if (!equals(newHighlights, highlights)) {
        setHighlights(newHighlights);
        setParentHighlights(newHighlights);
      }
    },
    [ disabled, american, highlights, nrOfNeighbours, setParentHighlights, ]
  );

  const onMouseLeave = useCallback(
    () => {
      setHighlights({});
      setParentHighlights({});
    },
    [ setParentHighlights, ]
  );

  const getChipByBetValue = useCallback(
    (value) => {
      const chip = chipsCache.current[value]
      || (chipsCache.current[value] = chips.reduce((acc, _chip) => (_chip.value <= value ? _chip : acc), {}));

      return chip;
    },
    [ chips, ]
  );

  const updateChip = useCallback(
    (index, value) => {
      const _selectedChip = getChipByBetValue(value);

      const chip = neighborChipsCache.current[index]
      || (neighborChipsCache.current[index] = racetrack.current.getElementById(`chip_${index}`));

      if (chip) {
        chip.style.stroke = _selectedChip.color;
        chip.style.opacity = 1;
      }
    },
    [ getChipByBetValue, ]
  );

  const clearNeighborChips = useCallback(() => {
    values(neighborChipsCache.current).forEach((el) => {
      el && (el.style.opacity = 0);
    });
  }, []);

  const placeNeighborChips = useCallback(
    () => {
      clearNeighborChips();
      values(bets).filter(({ index, }) => index < 200).map(({ index, value, }) => updateChip(index, value));
    },
    [ bets, updateChip, clearNeighborChips, ]
  );

  const increment = useCallback(
    () => {
      setNrOfNeighbours(nrOfNeighbours === 9 ? 0 : nrOfNeighbours + 1);
    },
    [ nrOfNeighbours, ]
  );

  const decrement = useCallback(
    () => {
      setNrOfNeighbours(nrOfNeighbours === 0 ? 9 : nrOfNeighbours - 1);
    },
    [ nrOfNeighbours, ]
  );

  const getCellBounds = useCallback((index) => {
    if (!racetrackWrapper.current) return {};
    const el = racetrackWrapper.current.querySelector('#index-101');
    if (!el) return {};

    const straightBetElBounds = el.getBoundingClientRect();
    const size = min(straightBetElBounds.width, straightBetElBounds.height);
    const chip = racetrackWrapper.current.querySelector(`#chip_${index}`);

    const y = chip.getAttribute('cy');
    const x = chip.getAttribute('cx');

    return {
      y: y - size / 2,
      x: x - size / 2,
      size,
    };
  }, []);

  const updateChipsPositions = () => {
    if (!(window.bowser || {}).isHandheld || !racetrackWrapper.current) return;

    placeNeighborChips();

    const _chips = values(frenchBets).reduce((acc, { index, }) => {
      const bounds = getCellBounds(index);
      const el = racetrackWrapper.current.querySelector(`#chip_container_${index}`);
      if (!el) return acc;
      const chip = el.querySelector(`#chip-${index}`);

      return {
        ...acc,
        [index]: {
          bounds,
          el,
          chip,
        },
      };
    }, {});

    for (const { bounds, el, chip, } of values(_chips)) {
      const { x, y, size, } = bounds;
      el.firstChild.setAttribute('x', x);
      el.firstChild.setAttribute('y', y);
      chip.style.width = size;
      chip.style.height = size;
    }
  };

  const placeChip = useCallback(
    (index, value, valid) => {
      const { x, y, size, } = getCellBounds(index);

      return (
        <g key={index} id={`chip_container_${index}`}>
          <Amount values={{ betValue: { value, type: 'chip', }, }} format={format}>
            {({ betValue, }) => (
              <Chip
                {...getChipByBetValue(value)}
                id={`chip-${index}`}
                x={x}
                y={y}
                width={size}
                height={size}
                size={size}
                value={betValue}
                style={{ opacity: valid ? 1 : 0.25, }}
              />
            )}
          </Amount>
        </g>
      );
    },
    [ format, getChipByBetValue, getCellBounds, ]
  );

  const placeChips = useCallback(
    () => values(frenchBets).map(({ index, value, valid, }) => placeChip(
      index,
      getFrenchBetTotal({
        index,
        value,
      }),
      valid
    )),
    [ frenchBets, placeChip, ]
  );

  useEffect(
    () => {
      window.addEventListener('orientationchange', clearCache);

      return () => window.removeEventListener('orientationchange', clearCache);
    },
    [ clearCache, ]
  );

  useEffect(() => {
    if (didMountRef.current) {
      updateChipsPositions();
    } else didMountRef.current = true;
  });

  useEffect(
    () => {
      ls.put(NEIGHBOURS_NUMBER_KEY, nrOfNeighbours);
    },
    [ nrOfNeighbours, ]
  );

  const locales = useIntl({ keys: racetrackKeys, });
  const highlightEvents = useMemo(
    () => (isHandheld
      ? { onPointerDown: onMouseEnter, onTouchStart: onMouseEnter, }
      : { onMouseEnter, onMouseMove: onMouseEnter, }),
    [ onMouseEnter, ]
  );

  const containerEvents = useMemo(() => (isHandheld ? { onTouchEnd, } : { onMouseLeave, }), [
    onTouchEnd,
    onMouseLeave,
  ]);

  return (
    <Metrics key="metrics" getProps={pick([ 'orientation', ])}>
      {({ orientation, }) => {
        const currentOrientation = isHandheld ? orientation : 'landscape';

        const racetrackPath = american ? [ 'american', currentOrientation, ] : [ currentOrientation, ];
        const RacetrackView = path(racetrackPath)(racetrackComponents);

        return (
          <Container
            style={{ ...(!isHandheld && { opacity: 1, }), ...style, }}
            className={cx({ [idleClassName]: idle, [mobileContainerClassName]: isHandheld, }, className)}
            innerRef={racetrackWrapper}
            {...containerEvents}
          >
            <NeighboursSelector
              nrOfNeighbours={nrOfNeighbours}
              increment={increment}
              decrement={decrement}
              showLabel={!isHandheld}
            />
            <StyledRacetrack
              viewBox={!isHandheld ? assets.landscape.viewBox : assets[orientation].viewBox}
              innerRef={racetrack}
              data-name="racetrack"
              className={cx({ [mobileRacetrack]: isHandheld, })}
            >
              <Suspense maxDuration={500} fallback={null}>
                <RacetrackView
                  locales={locales}
                  onMount={onRacetrackMount}
                  highlights={isEmpty(highlights) ? parentHighlights : highlights}
                  onClick={handleOnClick}
                  {...highlightEvents}
                  sectorChips={
                    !american && isHandheld && racetrackWrapper.current ? placeChips() : undefined
                  }
                />
              </Suspense>
            </StyledRacetrack>
          </Container>
        );
      }}
    </Metrics>
  );
};

Racetrack.propTypes = {
  onClick: func,
  onMouseOver: func,
  onMouseOut: func,
  selectedChip: object,
  style: object,
  idle: bool,
  chips: array,
  bets: object,
  frenchBets: object,
  format: object,
  disabled: bool,
  orientation: string,
  setHighlights: func,
  highlights: object,
  american: bool,
};

Racetrack.defaultProps = {
  onClick: () => {},
  onMouseOver: () => {},
  onMouseOut: () => {},
  idle: false,
  disabled: false,
  orientation: 'landscape',
};

export default Racetrack;
