import React, {lazy,Suspense,useState,useEffect,useCallback,useRef,} from "react";
import { connect } from "react-redux";
import { cx } from "@emotion/css";
import { applySpec } from "ramda";
import bowser from "bowser";
import { Provider as BoardToggleProvider } from "../../contexts/boardToggle";

import { Container } from "./style";

import config from "../../config";
import {canPlaceBetsSelector,} from "../../store/selectors";

const GameFooter = lazy(config.components.GameFooter || (() => import("../GameFooter")));
const GameHeader = lazy(config.components.GameHeader || (() => import("../GameHeader")));
const GameMenu = lazy(config.components.GameMenu || (() => import("../GameMenu")));
const GameNotifications = lazy(config.components.GameNotifications || (() => import("../GameNotifications")));
const GameResults = lazy(config.components.GameResults || (() => import("../GameResults")));
const GameWidgets = lazy(config.components.GameWidgets || (() => import("../GameWidgets")));
const GameBoard = lazy(config.components.GameBoard || (() => Promise.resolve({ default: () => null })));


function GameArea({ canPlaceBets }) {

  return (
    <Container>
      <Suspense fallback="">
        <BoardToggleProvider>
          <GameHeader />
          <GameBoard />
          <GameResults style={{ height: `24%` }} />

          <GameFooter />
          <GameNotifications />
        </BoardToggleProvider>
      </Suspense>
    </Container>
  );
}

const mapStateToProps = applySpec({
  canPlaceBets: canPlaceBetsSelector,
});

const mapDispatchToProps = {};

export default connect(mapStateToProps, mapDispatchToProps)(GameArea);
