import { actions, selectors, } from '../../../tykhe/bootstrap';
import { cx, } from '@emotion/css';
import { ls, isNumber, } from '../../../tykhe/utils';
import bowser from 'bowser';
import {
  bool, func, object, array,
} from 'prop-types';
import { applySpec, } from 'ramda';
import React, { Component, createRef, } from 'react';
import { connect, } from 'react-redux';
import { localizedGreetingsVideoSelector, } from '../../store/selectors';
import { GREETINGS_VIDEO_LAST_PLAYED_INDEX_KEY, } from './constants';
import { Player, } from './player';
import {
  MobilePortraitBackground,
  StyledContainer,
  mobileStyledContainerClassName,
  fadeOutClassName,
  FADEOUT_DURATION,
} from './style';

const { tableSelector, volumeSelector, isGameStartedSelector, } = selectors;
const {
  videoActions: {
    videoResume,
  },
  mediaActions: {
    autoPlayMuteSet,
  },
} = actions;
const isHandheld = bowser.mobile || bowser.tablet;

const getVideoSource = (greetingsVideoList) => {
  if (!greetingsVideoList.length) {
    return undefined;
  }
  const [ err, lsVideoLastPlayedIndex, ] = ls.get(GREETINGS_VIDEO_LAST_PLAYED_INDEX_KEY);
  let greetingsVideoIndexToPlay;

  if (err || !isNumber(lsVideoLastPlayedIndex) || lsVideoLastPlayedIndex + 1 >= greetingsVideoList.length) {
    greetingsVideoIndexToPlay = 0;
  } else {
    greetingsVideoIndexToPlay = lsVideoLastPlayedIndex + 1;
  }

  const pickedVideo = greetingsVideoList[greetingsVideoIndexToPlay];

  ls.put(GREETINGS_VIDEO_LAST_PLAYED_INDEX_KEY, greetingsVideoIndexToPlay);
  return isHandheld ? pickedVideo.LOW : pickedVideo.HIGH;
};

class GreetingsVideo extends Component {

  static play() {
    // `playerStatic.current` will be `null` when no greeting video is configured in back office
    GreetingsVideo.playerStatic.current && GreetingsVideo.playerStatic.current.play();
  }

  constructor(props) {
    super(props);
    this.state = {
      fadingOut: false,
      videoEnded: false,
      videoStarted: false,
      videoSource: getVideoSource(props.greetingsVideoList),
    };
  }

  componentDidUpdate() {
    if (this.props.gameStarted && !this.state.videoStarted) {
      if (this.state.videoSource) {
        if (!isHandheld) {
          // eslint-disable-next-line react/no-did-update-set-state
          this.setState({
            videoStarted: true,
          });
          GreetingsVideo.playerStatic.current.play();
        }
      } else {
        this.props.startStream();
      }
    }
  }

  onVideoEndHandler = () => this.setState({ videoEnded: true, });

  onNotAllowedErrorHandler = () => this.props.autoMuteGame(true);

  onPlayFatalErrorHandler = () => {
    // for some reason the greetings video cannot play.
    // skip it and continue to the game.
    this.onVideoEndHandler();
    this.props.startStream();
  };

  onVideoTimeUpdateHandler = (currentTime, duration) => {
    if (!this.state.fadingOut && duration - currentTime < FADEOUT_DURATION) {
      this.setState({ fadingOut: true, });
      this.props.startStream();
    }
  };

  static playerStatic = createRef();

  render() {
    const {
      volume: {
        value: volumeValue,
        muted,
      },
    } = this.props;

    return !this.state.videoEnded && this.state.videoSource ? (
      <React.Fragment>
        <StyledContainer
          className={cx({
            [mobileStyledContainerClassName]: isHandheld,
            [fadeOutClassName]: this.state.fadingOut,
          })}
        >
          <Player
            ref={GreetingsVideo.playerStatic}
            muted={muted}
            volume={volumeValue}
            source={this.state.videoSource}
            isHandheld={isHandheld}
            onTimeUpdate={this.onVideoTimeUpdateHandler}
            onEnd={this.onVideoEndHandler}
            onNotAllowedError={this.onNotAllowedErrorHandler}
            onPlayFatalError={this.onPlayFatalErrorHandler}
          />
        </StyledContainer>
        { isHandheld && <MobilePortraitBackground />}
      </React.Fragment>
    ) : null;
  }

}

const mapStateToProps = applySpec({
  table: tableSelector,
  volume: volumeSelector,
  gameStarted: isGameStartedSelector,
  greetingsVideoList: localizedGreetingsVideoSelector,
});

const mapDispatchToProps = {
  startStream: videoResume,
  autoMuteGame: autoPlayMuteSet,
};

GreetingsVideo.propTypes = {
  startStream: func,
  autoMuteGame: func,
  volume: object,
  gameStarted: bool,
  greetingsVideoList: array,
};

export default connect(mapStateToProps, mapDispatchToProps)(GreetingsVideo);

export const PlayGreetingsVideo = GreetingsVideo.play;
