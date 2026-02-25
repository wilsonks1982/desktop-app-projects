import React, {
  useState, useCallback, Fragment, useEffect, useContext,
} from 'react';
import {
  bool, func, string, number,
} from 'prop-types';

import { connect, } from 'react-redux';
import { cx, } from '@emotion/css';
import bowser from 'bowser';
import {
  PLACE_YOUR_BETS, GAME_RESULT, LAST_BETS, NO_MORE_BETS,
} from '../../../tykhe/constants/es';
import { Order, } from 'flowr';
import { applySpec, isNil, } from 'ramda';
import { useOrientationChange, usePrevious, } from '../../../tykhe/hooks';
import { actions, useIntl, } from '../../../tykhe/bootstrap';
import {BoardToggleContext}  from '../../../tykhe/bootstrap';

import {
  PreviousSpinsStack, DesktopBetGrid, PortraitBetGrid, LandscapeBetGrid, StatsWheel,
} from '../../components';
import { GridSwitch, PreviousSpinsAction, Stats, } from './actions';
import { Left, Center, Right, } from './sections';
import { Racetrack, Statistics, } from './components';
import { getCurrentHighlights, } from '../../util/betUtils';
import statisticsIcon from '../../assets/icons/statistics.svg';
import { gridKeys, } from '../../constants/betLocaleKeys';
import { HighlightsContext, } from './contexts';

import {
  Container,
  mobileContainer,
  desktopContainer,
  pybMaskClassName,
  pybClassName,
  nmbClassName,
  mobileBetGridClassName,
  miniBetGrid,
  hiddenBetGrid,
  racetrackClassName,
  showRacetrack,
  miniPortraitGrid,
  visibleMiniPortraitGrid,
  MiniLandscapeGridContainer,
  miniLandscapeGrid,
  miniLandscapeGridUncover,
  visibleMiniLandscapeGridContainer,
  previousSpinsStack,
  mobileLandscapePreviousSpinsAction,
  leftSectionUncover,
  rightSectionUncover,
  previousSpinsActionClassName,
  scaledLeftSectionClassName,
  scaledRightSectionClassName,
  gridScaleClassName,
  racetrackScaleClassName,
} from './style';

import {
  idleGameBoardSelector,
  roundStatusSelector,
  winningNumberSelector,
  showTimerSelector,
  isRNGRouletteSelector,
} from '../../store/selectors';
import { Padding15 } from './sections/style';

const { soundActions, menuActions, } = actions;
const soundMeta = { soundName: 'click', spriteName: 'base_sprite', };

const ZOOM = {
  RACETRACK: 'racetrack',
  GRID: 'grid',
  NONE: 'none',
};

const isHandheld = bowser.mobile || bowser.tablet;
const sortOrder = isHandheld ? [ 1, 0, 2, ] : [ 0, 1, 2, ];

function GameBoard(props) {
  const [ { uncoverVideo, highlights, zoom, racetrackView, }, setState, ] = useState({
    uncoverVideo: false,
    highlights: {},
    zoom: ZOOM.NONE,
    racetrackView: false,
  });


  const previousProps = usePrevious(props);
  const { inactive, playSound, showTimer, setMenu, isRNGRoulette, } = props;
  const { racetrack, statistics, stats, ...gridLocales } = useIntl({
    keys: {
      stats: 'general.statistics',
      racetrack: 'roulette_ui.racetrack',
      statistics: 'roulette_ui.statistics',
      ...gridKeys,
    },
  });

  
  const { toggled, toggle, } = useContext(BoardToggleContext);


  const setHighlights = useCallback((values) => {
    setState((prevState) => ({ ...prevState, highlights: values, }));
  }, []);

  useEffect(
    () => {
      if (inactive) {
        setState((prevState) => ({ ...prevState, zoom: ZOOM.NONE, }));
      }

      if (props.roundStatus === PLACE_YOUR_BETS && previousProps && previousProps.roundStatus !== PLACE_YOUR_BETS) {
        toggle(false);
      }

      if (
        isRNGRoulette
        && !isHandheld
        && previousProps
      ) {
        if (props.roundStatus === NO_MORE_BETS && previousProps.roundStatus !== NO_MORE_BETS) {
          // if the new round state is no more bets, hide the board
          toggle(true);
        }
        if (props.roundStatus !== NO_MORE_BETS && previousProps.roundStatus === NO_MORE_BETS) {
          // show the board after no more bets round state
          toggle(false);
        }
      }

      if (
        props.winningNumber !== (previousProps && previousProps.winningNumber)
        && props.roundStatus === GAME_RESULT
        && !isNil(props.winningNumber)
      ) {
        const winningHighlights = getCurrentHighlights(props.winningNumber).reduce(
          (acc, curr) => ({
            ...acc,
            [curr]: true,
          }),
          {}
        );
        setHighlights(winningHighlights);
      }

      if (props.roundStatus === PLACE_YOUR_BETS && previousProps && previousProps.roundStatus === GAME_RESULT) {
        setHighlights({});
      }
    },
    [ props, inactive, previousProps, setHighlights, toggle, isRNGRoulette, ]
  );

  const orientation = useOrientationChange();
  const BetGrid = orientation === 'landscape' ? LandscapeBetGrid : PortraitBetGrid;


  return (
    <Container
      data-name="game-board"
    >
      <HighlightsContext.Provider value={{ highlights, setHighlights, }}>

          <Center
            inactive={inactive}
            showTimer={showTimer}
            data-name="center-section"
          >
              <DesktopBetGrid /> 
          </Center>
  
      </HighlightsContext.Provider>
    </Container>
  );
}

GameBoard.propTypes = {
  inactive: bool,
  playSound: func,
  roundStatus: string,
  winningNumber: number,
  showTimer: bool,
  setMenu: func,
  isRNGRoulette: bool,
};

GameBoard.defaultProps = {
  playSound: () => {},
  setMenu: () => {},
};

const mapStateToProps = applySpec({
  inactive: idleGameBoardSelector,
  winningNumber: winningNumberSelector,
  roundStatus: roundStatusSelector,
  showTimer: showTimerSelector,
  isRNGRoulette: isRNGRouletteSelector,
});

const { sound, } = soundActions;
const mapDispatchToProps = {
  playSound: sound.play,
  setMenu: menuActions.menu.set,
};

export default connect(mapStateToProps, mapDispatchToProps)(GameBoard);
