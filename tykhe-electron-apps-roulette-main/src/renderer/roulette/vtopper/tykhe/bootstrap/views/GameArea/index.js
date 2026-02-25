import React, {
  lazy,
  Suspense,
  useState,
  useEffect,
  useCallback,
  useRef,
} from "react";
import { connect } from "react-redux";
import { cx } from "@emotion/css";
import { applySpec } from "ramda";
import bowser from "bowser";
import { Provider as BoardToggleProvider } from "../../contexts/boardToggle";

import { Container } from "./style";

import config from "../../config";
import { PLACE_YOUR_BETS, NO_MORE_BETS, GAME_RESULT } from "../../../constants/es";
import {
  canPlaceBetsSelector,
  roundStatusSelector,
  winningNumberSelector,
} from "../../store/selectors";

const GameHeader = lazy(
  config.components.GameHeader || (() => import("../GameHeader"))
);

const GameMenu = lazy(
  config.components.GameMenu || (() => import("../GameMenu"))
);

const GameWidgets = lazy(
  config.components.GameWidgets || (() => import("../GameWidgets"))
);

const StatsWheel = lazy(
  config.components.StatsWheel ||
    (() => Promise.resolve({ default: () => null }))
);

const StatsTable = lazy(
  config.components.StatsTable ||
    (() => Promise.resolve({ default: () => null }))
);

const PreviousSpinsStack = lazy(
  config.components.PreviousSpinsStack ||
    (() => Promise.resolve({ default: () => null }))
);

const GameBoard = lazy(
  config.components.GameBoard ||
    (() => Promise.resolve({ default: () => null }))
);

const GameNotifications = lazy(
  config.components.GameNotifications || (() => import("../GameNotifications"))
);

const GameFooter = lazy(
  config.components.GameFooter || (() => import("../GameFooter"))
);
const GameResults = lazy(
  config.components.GameResults || (() => import("../GameResults"))
);

const VideoPlayer = lazy(
  config.components.VideoPlayer || (() => import("../GameVideo/VideoPlayer"))
);

const Racetrack = lazy(
  config.components.Racetrack ||
    (() => Promise.resolve({ default: () => null }))
);

import BetToolbar from "../../components/BetToolbar";
import {
  betToolbarClassName,
  chipSelectorClassName,
  hiddenClassName,
  visibleClassName,
} from "../../components/style";
import ChipSelector from "../../components/ChipSelector";

import { useAppState } from "../../hooks";
import { shouldShowJackpotSelector } from "../../store/selectors/jackpot";
const shouldShowJackpotSpec = applySpec({
  isJackpotEnabled: shouldShowJackpotSelector,
});

function GameArea({ roundStatus, canPlaceBets, winningNumber }) {

  const {
    REACT_APP_API_ORIGIN = `http://${window.location.host}`,
  } = window


  return (
    <Container>
      <Suspense fallback="">
        <BoardToggleProvider>
          <GameBoard />
          <GameResults style={{ height: `24%` }} />
          {roundStatus == PLACE_YOUR_BETS ? (
            <VideoPlayer
              url={`${REACT_APP_API_ORIGIN}/assets/videos/WheelSpin.webm`}
            />
          ) : null}
          {roundStatus == NO_MORE_BETS ? (
            <VideoPlayer
              url={`${REACT_APP_API_ORIGIN}/assets/videos/WheelSpinWithBall.webm`}
            />
          ) : null}

          {roundStatus == GAME_RESULT && winningNumber == 0 ? (
            <VideoPlayer
              url={`${REACT_APP_API_ORIGIN}/assets/videos/WheelSpin_Number_Highlight/WheelSpin_0.webm`}
            />
          ) : null}
          {roundStatus == GAME_RESULT && winningNumber == 1 ? (
            <VideoPlayer
              url={`${REACT_APP_API_ORIGIN}/assets/videos/WheelSpin_Number_Highlight/WheelSpin_1.webm`}
            />
          ) : null}
          {roundStatus == GAME_RESULT && winningNumber == 2 ? (
            <VideoPlayer
              url={`${REACT_APP_API_ORIGIN}/assets/videos/WheelSpin_Number_Highlight/WheelSpin_2.webm`}
            />
          ) : null}
          {roundStatus == GAME_RESULT && winningNumber == 3 ? (
            <VideoPlayer
              url={`${REACT_APP_API_ORIGIN}/assets/videos/WheelSpin_Number_Highlight/WheelSpin_3.webm`}
            />
          ) : null}
          {roundStatus == GAME_RESULT && winningNumber == 4 ? (
            <VideoPlayer
              url={`${REACT_APP_API_ORIGIN}/assets/videos/WheelSpin_Number_Highlight/WheelSpin_4.webm`}
            />
          ) : null}
          {roundStatus == GAME_RESULT && winningNumber == 5 ? (
            <VideoPlayer
              url={`${REACT_APP_API_ORIGIN}/assets/videos/WheelSpin_Number_Highlight/WheelSpin_5.webm`}
            />
          ) : null}
          {roundStatus == GAME_RESULT && winningNumber == 6 ? (
            <VideoPlayer
              url={`${REACT_APP_API_ORIGIN}/assets/videos/WheelSpin_Number_Highlight/WheelSpin_6.webm`}
            />
          ) : null}
          {roundStatus == GAME_RESULT && winningNumber == 7 ? (
            <VideoPlayer
              url={`${REACT_APP_API_ORIGIN}/assets/videos/WheelSpin_Number_Highlight/WheelSpin_7.webm`}
            />
          ) : null}
          {roundStatus == GAME_RESULT && winningNumber == 8 ? (
            <VideoPlayer
              url={`${REACT_APP_API_ORIGIN}/assets/videos/WheelSpin_Number_Highlight/WheelSpin_8.webm`}
            />
          ) : null}
          {roundStatus == GAME_RESULT && winningNumber == 9 ? (
            <VideoPlayer
              url={`${REACT_APP_API_ORIGIN}/assets/videos/WheelSpin_Number_Highlight/WheelSpin_9.webm`}
            />
          ) : null}
          {roundStatus == GAME_RESULT && winningNumber == 10 ? (
            <VideoPlayer
              url={`${REACT_APP_API_ORIGIN}/assets/videos/WheelSpin_Number_Highlight/WheelSpin_10.webm`}
            />
          ) : null}
          {roundStatus == GAME_RESULT && winningNumber == 11 ? (
            <VideoPlayer
              url={`${REACT_APP_API_ORIGIN}/assets/videos/WheelSpin_Number_Highlight/WheelSpin_11.webm`}
            />
          ) : null}
          {roundStatus == GAME_RESULT && winningNumber == 12 ? (
            <VideoPlayer
              url={`${REACT_APP_API_ORIGIN}/assets/videos/WheelSpin_Number_Highlight/WheelSpin_12.webm`}
            />
          ) : null}
          {roundStatus == GAME_RESULT && winningNumber == 13 ? (
            <VideoPlayer
              url={`${REACT_APP_API_ORIGIN}/assets/videos/WheelSpin_Number_Highlight/WheelSpin_13.webm`}
            />
          ) : null}
          {roundStatus == GAME_RESULT && winningNumber == 14 ? (
            <VideoPlayer
              url={`${REACT_APP_API_ORIGIN}/assets/videos/WheelSpin_Number_Highlight/WheelSpin_14.webm`}
            />
          ) : null}
          {roundStatus == GAME_RESULT && winningNumber == 15 ? (
            <VideoPlayer
              url={`${REACT_APP_API_ORIGIN}/assets/videos/WheelSpin_Number_Highlight/WheelSpin_15.webm`}
            />
          ) : null}
          {roundStatus == GAME_RESULT && winningNumber == 16 ? (
            <VideoPlayer
              url={`${REACT_APP_API_ORIGIN}/assets/videos/WheelSpin_Number_Highlight/WheelSpin_16.webm`}
            />
          ) : null}
          {roundStatus == GAME_RESULT && winningNumber == 17 ? (
            <VideoPlayer
              url={`${REACT_APP_API_ORIGIN}/assets/videos/WheelSpin_Number_Highlight/WheelSpin_17.webm`}
            />
          ) : null}
          {roundStatus == GAME_RESULT && winningNumber == 18 ? (
            <VideoPlayer
              url={`${REACT_APP_API_ORIGIN}/assets/videos/WheelSpin_Number_Highlight/WheelSpin_18.webm`}
            />
          ) : null}
          {roundStatus == GAME_RESULT && winningNumber == 19 ? (
            <VideoPlayer
              url={`${REACT_APP_API_ORIGIN}/assets/videos/WheelSpin_Number_Highlight/WheelSpin_19.webm`}
            />
          ) : null}
          {roundStatus == GAME_RESULT && winningNumber == 20 ? (
            <VideoPlayer
              url={`${REACT_APP_API_ORIGIN}/assets/videos/WheelSpin_Number_Highlight/WheelSpin_20.webm`}
            />
          ) : null}
          {roundStatus == GAME_RESULT && winningNumber == 21 ? (
            <VideoPlayer
              url={`${REACT_APP_API_ORIGIN}/assets/videos/WheelSpin_Number_Highlight/WheelSpin_21.webm`}
            />
          ) : null}
          {roundStatus == GAME_RESULT && winningNumber == 22 ? (
            <VideoPlayer
              url={`${REACT_APP_API_ORIGIN}/assets/videos/WheelSpin_Number_Highlight/WheelSpin_22.webm`}
            />
          ) : null}
          {roundStatus == GAME_RESULT && winningNumber == 23 ? (
            <VideoPlayer
              url={`${REACT_APP_API_ORIGIN}/assets/videos/WheelSpin_Number_Highlight/WheelSpin_23.webm`}
            />
          ) : null}
          {roundStatus == GAME_RESULT && winningNumber == 24 ? (
            <VideoPlayer
              url={`${REACT_APP_API_ORIGIN}/assets/videos/WheelSpin_Number_Highlight/WheelSpin_24.webm`}
            />
          ) : null}
          {roundStatus == GAME_RESULT && winningNumber == 25 ? (
            <VideoPlayer
              url={`${REACT_APP_API_ORIGIN}/assets/videos/WheelSpin_Number_Highlight/WheelSpin_25.webm`}
            />
          ) : null}
          {roundStatus == GAME_RESULT && winningNumber == 26 ? (
            <VideoPlayer
              url={`${REACT_APP_API_ORIGIN}/assets/videos/WheelSpin_Number_Highlight/WheelSpin_26.webm`}
            />
          ) : null}
          {roundStatus == GAME_RESULT && winningNumber == 27 ? (
            <VideoPlayer
              url={`${REACT_APP_API_ORIGIN}/assets/videos/WheelSpin_Number_Highlight/WheelSpin_27.webm`}
            />
          ) : null}
          {roundStatus == GAME_RESULT && winningNumber == 28 ? (
            <VideoPlayer
              url={`${REACT_APP_API_ORIGIN}/assets/videos/WheelSpin_Number_Highlight/WheelSpin_28.webm`}
            />
          ) : null}
          {roundStatus == GAME_RESULT && winningNumber == 29 ? (
            <VideoPlayer
              url={`${REACT_APP_API_ORIGIN}/assets/videos/WheelSpin_Number_Highlight/WheelSpin_29.webm`}
            />
          ) : null}
          {roundStatus == GAME_RESULT && winningNumber == 30 ? (
            <VideoPlayer
              url={`${REACT_APP_API_ORIGIN}/assets/videos/WheelSpin_Number_Highlight/WheelSpin_30.webm`}
            />
          ) : null}
          {roundStatus == GAME_RESULT && winningNumber == 31 ? (
            <VideoPlayer
              url={`${REACT_APP_API_ORIGIN}/assets/videos/WheelSpin_Number_Highlight/WheelSpin_31.webm`}
            />
          ) : null}
          {roundStatus == GAME_RESULT && winningNumber == 32 ? (
            <VideoPlayer
              url={`${REACT_APP_API_ORIGIN}/assets/videos/WheelSpin_Number_Highlight/WheelSpin_32.webm`}
            />
          ) : null}
          {roundStatus == GAME_RESULT && winningNumber == 33 ? (
            <VideoPlayer
              url={`${REACT_APP_API_ORIGIN}/assets/videos/WheelSpin_Number_Highlight/WheelSpin_33.webm`}
            />
          ) : null}
          {roundStatus == GAME_RESULT && winningNumber == 34 ? (
            <VideoPlayer
              url={`${REACT_APP_API_ORIGIN}/assets/videos/WheelSpin_Number_Highlight/WheelSpin_34.webm`}
            />
          ) : null}
          {roundStatus == GAME_RESULT && winningNumber == 35 ? (
            <VideoPlayer
              url={`${REACT_APP_API_ORIGIN}/assets/videos/WheelSpin_Number_Highlight/WheelSpin_35.webm`}
            />
          ) : null}
          {roundStatus == GAME_RESULT && winningNumber == 36 ? (
            <VideoPlayer
              url={`${REACT_APP_API_ORIGIN}/assets/videos/WheelSpin_Number_Highlight/WheelSpin_36.webm`}
            />
          ) : null}
        </BoardToggleProvider>
      </Suspense>
    </Container>
  );
}

const mapStateToProps = applySpec({
  roundStatus: roundStatusSelector,
  canPlaceBets: canPlaceBetsSelector,
  winningNumber: winningNumberSelector,
});

const mapDispatchToProps = {};

export default connect(mapStateToProps, mapDispatchToProps)(GameArea);
