import React, { lazy, Suspense, useState, useEffect, useCallback, useRef } from 'react';
import { cx } from '@emotion/css';
import { connect } from 'react-redux';
import { object, bool, func, string } from 'prop-types';
import { applySpec } from 'ramda';
import bowser from 'bowser';

//Selectors
import { isLoadedSelector, preloaderConfigSelector } from '../../store/selectors/preloader';
import { canPlaceBetsSelector, roundStatusSelector } from '../../store/selectors';
import { videoReadyStatusSelector } from '../../store/selectors/video';


//Styles
import { mobilePreloaderClassName, preloaderClassName } from './style';

//Components
import config from "../../config";
const GameError = lazy(() => import("../GameError"));
const GameDialog = lazy(() => import("../GameDialog"));
const Preloader = lazy(config.components.Preloader || (() => import("../../components/Preloader")));

//Hooks
import { useIntl, usePrompt } from "../../hooks";
import { appStart } from '../../store/slices/appSlice';
import { gameStart } from '../../store/slices/gameSlice';
import { fullscreenRequest } from '../../store/slices/headerSlice';

var isHandheld = bowser.mobile || bowser.tablet;

export const Game = ({
  preloader,
  isLoaded,
  isVideoReady,
  roundStatus,
  canPlaceBets,
  toggleFullscreen,
  appStart,
  gameStart,
}) => {
  const { gameName, ...rest } = preloader;

  const [isVideoLoaded, setIsVideoLoaded] = useState(false)
  const [gameAreaLoaded, setGameAreaLoaded] = useState(false)

  var gameAreaRef = useRef();
  var gameAreaPromise = useRef();

  useEffect(function () {
    if (isLoaded && !gameAreaRef.current && !gameAreaPromise.current) {
      gameAreaPromise.current = import('../GameArea');
      gameAreaPromise.current.then(function (res) {
        gameAreaRef.current = res.default;
        appStart();
        setGameAreaLoaded(true);
        ;
      });
    }

    if (isLoaded && !isHandheld) {
      gameStart();
    }
  }, [isLoaded]);


   const _onPlay = function ({goFullscreen, playSounds}) {
    goFullscreen && toggleFullscreen({on: true});
  }

  var GameArea = gameAreaRef.current;
  const { localeGameName, playLabel } = useIntl({ keys: { localeGameName: `games.${gameName}`, playLabel: 'general.tap_to_play' } })


  return (
    <Suspense fallback="">
      {isLoaded && gameAreaLoaded && <GameArea /> }
      <Preloader
        {...rest}
        className={cx(preloaderClassName)}
        gameName={localeGameName}
        on={!isLoaded}
        onPlay={() => null}
        onStart={gameStart}
        playLabel={playLabel}
      />,
      <GameDialog />
      <GameError />
    </Suspense>
  )
}

Game.propTypes = {
  preloader: object,
  isLoaded: bool,
  isVideoReady: bool,
  roundStatus: string,
  toggleFullscreen: func,
  appStart: func,
  gameStart: func,
}

const mapStateToProps = applySpec({
  preloader: preloaderConfigSelector,
  isLoaded: isLoadedSelector,//Round id is > 0
  isVideoReady: videoReadyStatusSelector,
  roundStatus: roundStatusSelector,
  canPlaceBets: canPlaceBetsSelector,
});

const mapDispatchToProps = {
  toggleFullscreen: fullscreenRequest,
  appStart: appStart,
  gameStart: gameStart
}

export default connect(mapStateToProps, mapDispatchToProps)(Game)
