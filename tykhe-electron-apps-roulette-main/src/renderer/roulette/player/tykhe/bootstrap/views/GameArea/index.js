import React, {
  lazy,
  Suspense,
  useState,
  useEffect,
  useCallback,
  useRef,
} from "react";
import { cx } from "@emotion/css";
import { applySpec } from "ramda";
import bowser from "bowser";
import { Provider as BoardToggleProvider } from "../../contexts/boardToggle";

import {
  VBoxContainer,
  VBoxSpaceAround,
  Container,
  Main,
  mainMobileClassName,
  HBox100,
  HBoxDisplayArea,
  HBoxTouchArea,
  RaceTrackContainer,
  StatsWheelContainer,
  StatsTableContainer,
} from "./style";

import config from "../../config";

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

function GameArea({ canPlaceBets }) {
  const [showJackpot, setShowJackpot] = useState(false);
  const [{ isJackpotEnabled }] = useAppState(shouldShowJackpotSpec);
  const { gameBoardHeight } = config;
  const isHandheld = bowser.mobile || bowser.tablet;
  const gameResultsStyle = !isHandheld ? { height: `35%` } : {};
  const gameToolsStyle = { height: `${100 - gameBoardHeight}%` };

  console.log(`Jackpot Enabled=${isJackpotEnabled}`);

  return (
    <VBoxContainer>
      <Suspense fallback="">
        <BoardToggleProvider>
          <GameHeader />

          <GameResults style={gameResultsStyle} {...config.props.GameResults} />
          
          <HBoxDisplayArea>
            {/* <StatsTableContainer>
              <StatsTable
                canBet={false}
                onClick={(index) => console.log(`Clicked${index}`)}
              />
            </StatsTableContainer> */}
            {canPlaceBets ? (
              <RaceTrackContainer>
                <Racetrack />
              </RaceTrackContainer>
            ) : null}
            <StatsWheelContainer>
              <PreviousSpinsStack
                count={10}
                highlightCellSize={46}
                cellSize={36}
                onCellClick={(index) => console.log(`Clicked${index}`)}
              />
            </StatsWheelContainer>
            {/* <StatsWheel
              idle={true}
              onSectionClick={(index) => console.log(`${index}`)}
            /> */}
            <GameMenu></GameMenu>
            {/* <GameWidgets></GameWidgets> */}
          </HBoxDisplayArea>

          <GameNotifications />

          <HBoxTouchArea>
            <VBoxSpaceAround>
              <GameBoard />
              <HBox100>
                <ChipSelector
                  className={cx(
                    chipSelectorClassName,
                    !canPlaceBets ? hiddenClassName : visibleClassName
                  )}
                />
                <BetToolbar
                  className={cx(
                    betToolbarClassName,
                    !canPlaceBets ? hiddenClassName : visibleClassName
                  )}
                />
              </HBox100>
            </VBoxSpaceAround>
          </HBoxTouchArea>

          <GameFooter />
        </BoardToggleProvider>
      </Suspense>
    </VBoxContainer>
  );
}

export default GameArea;
