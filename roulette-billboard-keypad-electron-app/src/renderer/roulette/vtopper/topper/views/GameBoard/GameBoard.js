import React from "react";
import { bool, func, string, number } from "prop-types";

import { connect } from "react-redux";
import { cx } from "@emotion/css";
import {
  PLACE_YOUR_BETS,
  GAME_RESULT,
  LAST_BETS,
  NO_MORE_BETS,
} from "../../../tykhe/constants/es";
import { applySpec, isNil } from "ramda";
import { actions, useAmount, useIntl } from "../../../tykhe/bootstrap";
const { soundActions, menuActions } = actions;

import { Left, Center, Right } from "./sections";

import {
  Container,
  StatsTableContainer,
  HotAndColdContainer,
  PreviousSpinsContainer,
  StatusContainer,
  StatusTitle,
  HotNumberContainer,
  ColdNumberContainer,
  LimitsAndPayoutsContainer,
  MinContainer,
  TableLimitText,
  MaxContainer,
  TableNameContainer,
  MinAmountContainer,
  MaxAmountContainer,
  TableNameStrContainer,
  TableNameText,
} from "./style";

import {
  coldNumbersSelector,
  hotNumbersSelector,
  idleGameBoardSelector,
  roundStatusSelector,
  winningNumberSelector,
  currentLimitsSelector,
  tableNameSelector,
  minBetSelector,
  maxBetSelector,
} from "../../store/selectors";

import {
  StatsWheel,
  StatsTable,
  PreviousSpinsStack,
  LimitsAndPayouts,
} from "../../components";
import { Cell } from "../../primitives";
import { formatAmount } from "../../../tykhe/utils";
import { getMinMaxLimits } from "../../../tykhe/bootstrap/util/getMinMaxLimits";
import { gameIdSelector } from "../../../tykhe/bootstrap/store/selectors";

function GameBoard({
  gameId,
  tableName = "CSR001",
  inactive,
  roundStatus,
  winningNumber,
  playSound,
  hotNumbers,
  coldNumbers,
  limits,
  minBet,
  maxBet,
}) {
  console.log(`minBet=${minBet} maxBet=${maxBet}`);

  const { minLimit, maxLimit } = useAmount({
    values: {
      minLimit: {
        value: minBet,
        type: "limit",
        showCurrencyCode: false,
      },
      maxLimit: {
        value: maxBet,
        type: "limit",
        showCurrencyCode: false,
      },
    },
  });

  return (
    <Container data-name="game-board">
      {/* <MinContainer></MinContainer> */}
      <MinAmountContainer>
        <TableLimitText>{`${minLimit}`}</TableLimitText>
      </MinAmountContainer>
      {/* <MaxContainer></MaxContainer> */}
      <MaxAmountContainer>
        <TableLimitText>{`${maxLimit}`}</TableLimitText>
      </MaxAmountContainer>
      <TableNameContainer></TableNameContainer>
      <TableNameStrContainer>
        <TableNameText>{`${tableName}`}</TableNameText>
      </TableNameStrContainer>

      <StatusContainer>
        {roundStatus == PLACE_YOUR_BETS ? (
          <StatusTitle>{"Place Your Bets"}</StatusTitle>
        ) : null}
        {roundStatus == NO_MORE_BETS ? (
          <StatusTitle>{"No More Bets!"}</StatusTitle>
        ) : null}
      </StatusContainer>
      <StatsWheel idle={true} />
      <StatsTableContainer>
        <StatsTable canBet={false} />
      </StatsTableContainer>
      <HotAndColdContainer>
        <HotNumberContainer>
          {hotNumbers.map((WinningNumber, idx) => (
            <Cell
              key={idx}
              data-name={`cell-${WinningNumber}`}
              size={50}
              color={Cell.getNumberColor(WinningNumber)}
              active={true}
            >
              {WinningNumber}
            </Cell>
          ))}
        </HotNumberContainer>
        <ColdNumberContainer>
          {coldNumbers.map((WinningNumber, idx) => (
            <Cell
              key={idx}
              data-name={`cell-${WinningNumber}`}
              size={50}
              color={Cell.getNumberColor(WinningNumber)}
              active={true}
            >
              {WinningNumber}
            </Cell>
          ))}
        </ColdNumberContainer>
      </HotAndColdContainer>
      <PreviousSpinsContainer>
        <PreviousSpinsStack
          highlightCellSize={180}
          cellSize={90}
          onCellClick={(index) => console.log(`Clicked${index}`)}
        />
      </PreviousSpinsContainer>
      {/* <LimitsAndPayoutsContainer>
        <LimitsAndPayouts limits={limits} />
    </LimitsAndPayoutsContainer> */}
    </Container>
  );
}

GameBoard.propTypes = {
  inactive: bool,
  roundStatus: string,
  winningNumber: number,
  playSound: func,
};

GameBoard.defaultProps = {
  playSound: () => {},
};

const mapStateToProps = applySpec({
  gameId: gameIdSelector,
  tableName: tableNameSelector,
  inactive: idleGameBoardSelector,
  winningNumber: winningNumberSelector,
  roundStatus: roundStatusSelector,
  hotNumbers: hotNumbersSelector,
  coldNumbers: coldNumbersSelector,
  limits: currentLimitsSelector,
  minBet: minBetSelector,
  maxBet: maxBetSelector,
});

const { sound } = soundActions;
const mapDispatchToProps = {
  playSound: sound.play,
};

export default connect(mapStateToProps, mapDispatchToProps)(GameBoard);
