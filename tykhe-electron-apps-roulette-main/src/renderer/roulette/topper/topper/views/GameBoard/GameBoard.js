import React from "react";
import {bool, func, string, number} from "prop-types";

import {connect} from "react-redux";
import {cx} from "@emotion/css";
import {PLACE_YOUR_BETS, GAME_RESULT, LAST_BETS, NO_MORE_BETS} from "../../../tykhe/constants/es";
import {applySpec, isNil} from "ramda";
import {actions as BootstrapActions, useAmount, useIntl} from "../../../tykhe/bootstrap";
const {soundActions, menuActions} = BootstrapActions;

import {Left, Center, Right} from "./sections";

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
    MinAmountContainer,
    MaxAmountContainer,
    TableNameStrContainer,
    TableLimitText,
    MinContainer,
    MaxContainer,
    TableNameContainer
} from "./style";

import {
    coldNumbersSelector,
    hotNumbersSelector,
    idleGameBoardSelector,
    roundStatusSelector,
    winningNumberSelector,
    currentLimitsSelector,
    gameIdSelector,
    tableNameSelector
} from "../../store/selectors";

coldNumbersSelector

import {StatsWheel, StatsTable, PreviousSpinsStack, LimitsAndPayouts} from "../../components";
import {Cell} from '../../primitives';
import {getMinMaxLimits} from "../../../tykhe/bootstrap/util/getMinMaxLimits";
import VideoPlayer from "../../../tykhe/bootstrap/views/GameVideo/VideoPlayer";

function GameBoard({
    gameId,
    tableName = "CSR001",
    inactive,
    roundStatus,
    winningNumber,
    playSound,
    hotNumbers,
    coldNumbers,
    limits
}) {

  const {
    REACT_APP_API_ORIGIN = `http://${window.location.host}`,
  } = window
  
    const {min: minBet, max: maxBet} = getMinMaxLimits({gameId, limits});

    const {minLimit, maxLimit} = useAmount({
        values: {
            minLimit: {
                value: minBet,
                type: "limit",
                showCurrencyCode: false
            },
            maxLimit: {
                value: maxBet,
                type: "limit",
                showCurrencyCode: false
            }
        }
    });

    return <Container data-name="game-board">

        <MinContainer/>
        <MinAmountContainer>
            <TableLimitText>{
                `${minLimit}`
            }</TableLimitText>
        </MinAmountContainer>
        <MaxContainer/>
        <MaxAmountContainer>
            <TableLimitText>{
                `${maxLimit}`
            }</TableLimitText>
        </MaxAmountContainer>
        <TableNameContainer/>
        <TableNameStrContainer>
            <TableLimitText>{
                `${tableName}`
            }</TableLimitText>
        </TableNameStrContainer>

        <StatusContainer> {
            roundStatus == PLACE_YOUR_BETS ? <StatusTitle>{"Place Your Bets"}</StatusTitle> : null
        }
            {
            roundStatus == NO_MORE_BETS ? <StatusTitle>{"No More Bets!"}</StatusTitle> : null
        } </StatusContainer>
        <StatsWheel idle={true}/>
        <StatsTableContainer>
            <StatsTable canBet={false}/>
        </StatsTableContainer>
        <HotAndColdContainer>
            <HotNumberContainer> {
                hotNumbers.map((WinningNumber, idx) => (
                    <Cell key={idx}
                        data-name={
                            `cell-${WinningNumber}`
                        }
                        size={40}
                        color={
                            Cell.getNumberColor(WinningNumber)
                        }
                        active={true}>
                        {WinningNumber} </Cell>
                ))
            } </HotNumberContainer>
            <ColdNumberContainer> {
                coldNumbers.map((WinningNumber, idx) => (
                    <Cell key={idx}
                        data-name={
                            `cell-${WinningNumber}`
                        }
                        size={40}
                        color={
                            Cell.getNumberColor(WinningNumber)
                        }
                        active={true}>
                        {WinningNumber} </Cell>
                ))
            } </ColdNumberContainer>
        </HotAndColdContainer>
        <PreviousSpinsContainer>
            <PreviousSpinsStack highlightCellSize={85}
                cellSize={45}
                onCellClick={
                    (index) => console.log(`Clicked${index}`)
                }/>
        </PreviousSpinsContainer>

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
    </Container>;
}

GameBoard.propTypes = {
    inactive: bool,
    roundStatus: string,
    winningNumber: number,
    playSound: func
};

GameBoard.defaultProps = {
    playSound: () => {}
};

const mapStateToProps = applySpec({
    gameId: gameIdSelector,
    tableName: tableNameSelector,
    inactive: idleGameBoardSelector,
    winningNumber: winningNumberSelector,
    roundStatus: roundStatusSelector,
    hotNumbers: hotNumbersSelector,
    coldNumbers: coldNumbersSelector,
    limits: currentLimitsSelector
});

const {soundPlay} = soundActions;
const mapDispatchToProps = {
    playSound: soundPlay
};

export default connect(mapStateToProps, mapDispatchToProps)(GameBoard);
