import {
  bool, func, number, string, oneOfType,
} from 'prop-types';
import React, {
  forwardRef, useCallback, useEffect, useImperativeHandle, useRef, useState,
} from 'react';
import { usePrevious, } from '../../../tykhe/hooks';
import { StyledVideo, mobileGameVideoClassName, } from './style';

const NOT_ALLOWED = 'NotAllowedError';


const Player = forwardRef((props, ref) => {
  const {
    muted,
    volume,
    source,
    isHandheld,
    onEnd,
    onTimeUpdate,
    onNotAllowedError,
    onPlayFatalError,
  } = props;
  const [ autoMuted, setAutoMuted, ] = useState(false);
  const player = useRef(null);
  const previousAutoMuted = usePrevious(autoMuted);

  // exposed video methods
  const play = async () => {
    try {
      isHandheld && document.body.classList.add(mobileGameVideoClassName);
      await player.current.play();
    } catch (err) {
      document.body.classList.remove(mobileGameVideoClassName);
      if (err.name === NOT_ALLOWED && !autoMuted) {
        setAutoMuted(true);
        onNotAllowedError();
      } else {
        onPlayFatalError();
      }
    }
  };


  useImperativeHandle(
    ref,
    () => ({
      play,
    })
  );

  // video event handlers
  const onTimeUpdatedHandler = useCallback(
    () => {
      onTimeUpdate(player.current.currentTime, player.current.duration);
    },
    [ onTimeUpdate, ]
  );

  const onEndedHandler = useCallback(
    () => {
      document.body.classList.remove(mobileGameVideoClassName);
      onEnd();
    },
    [ onEnd, ]
  );

  useEffect(
    () => {
      player.current.volume = Number(volume) / 100;
      player.current.muted = muted;
    },
    [ volume, muted, ]
  );

  useEffect(
    () => {
      previousAutoMuted !== undefined && previousAutoMuted !== autoMuted && play();
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [ autoMuted, ]
  );

  return (
    <StyledVideo
      innerRef={player}
      autoPlay={false}
      playsInline={true}
      src={source}
      muted={muted || autoMuted}
      onTimeUpdate={onTimeUpdatedHandler}
      onEnded={onEndedHandler}
    />
  );
});

Player.propTypes = {
  muted: bool,
  volume: oneOfType([ string, number, ]),
  source: string,
  isHandheld: bool,
  onEnd: func,
  onTimeUpdate: func,
  onNotAllowedError: func,
  onPlayFatalError: func,
};


export { Player, };
