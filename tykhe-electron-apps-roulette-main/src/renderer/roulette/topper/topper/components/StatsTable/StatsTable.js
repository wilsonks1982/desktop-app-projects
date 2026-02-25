import React, { useCallback } from "react";
import { object, bool, func } from "prop-types";
import { connect } from "react-redux";
import { applySpec } from "ramda";

import { hex2rgba } from "../../../tykhe/utils";
import { useIntl } from "../../../tykhe/bootstrap";

import {
  groupStatisticsSelector,
  isAmericanRouletteSelector,
} from "../../store/selectors";

import PercentBar from "./PercentBar";
import PercentSlider from "./PercentSlider";

import { Container, Row } from "./style";

const groupLabelKeys = {
  firstDozen: "roulette_ui.first_dozen",
  secondDozen: "roulette_ui.second_dozen",
  thirdDozen: "roulette_ui.third_dozen",
  leftHalf: "roulette_ui.left_half",
  rightHalf: "roulette_ui.right_half",
  firstColumn: "roulette_ui.first_column",
  secondColumn: "roulette_ui.second_column",
  thirdColumn: "roulette_ui.third_column",
  red: "roulette_ui.red",
  black: "roulette_ui.black",
  even: "roulette_ui.even",
  odd: "roulette_ui.odd",
};

const StatsTable = ({ className, groups, american, onClick, canBet }) => {
  const {
    firstDozen,
    secondDozen,
    thirdDozen,
    leftHalf,
    rightHalf,
    firstColumn,
    secondColumn,
    thirdColumn,
    red,
    black,
    even,
    odd,
    betOn,
  } = useIntl({ keys: { ...groupLabelKeys, betOn: "games_ui.bet_on" } });
  const onSectorClick = useCallback(
    (index) => canBet && onClick(index),
    [canBet, onClick]
  );

  return (
    <Container className={className}>
      <Row>
        <PercentSlider
          noDiff={american}
          items={[
            {
              canBet,
              onClick: () => onSectorClick(903),
              label: red,
              value: groups.GroupRed,
              style: {
                background: hex2rgba("#9d2837", 0.8),
              },
            },
            {
              canBet,
              onClick: () => onSectorClick(902),
              label: black,
              value: groups.GroupBlack,
              style: {
                background: "#13172e",
              },
            },
          ]}
        />
      </Row>
      <Row>
        <PercentSlider
          noDiff={american}
          items={[
            {
              canBet,
              onClick: () => onSectorClick(901),
              label: even,
              value: groups.GroupEven,
              style: {
                background: "blueviolet",
              },
            },
            {
              canBet,
              onClick: () => onSectorClick(904),
              label: odd,
              value: groups.GroupOdd,
              style: {
                background: "chocolate",
              },
            },
          ]}
        />
      </Row>
      <Row>
        <PercentSlider
          noDiff={american}
          items={[
            {
              canBet,
              onClick: () => onSectorClick(900),
              label: leftHalf,
              value: groups.Group1to18,
              style: {
                background: "salmon",
              },
            },
            {
              canBet,
              onClick: () => onSectorClick(905),
              label: rightHalf,
              value: groups.Group19to36,
              style: {
                background: "steelblue",
              },
            },
          ]}
        />
      </Row>
      <Row>
        <PercentBar
          {...{ betOn, canBet }}
          onClick={() => onSectorClick(800)}
          value={groups.Group1to12}
          label={firstDozen}
          style={{
              background: "firebrick",
            }}
        />
        <PercentBar
          {...{ betOn, canBet }}
          onClick={() => onSectorClick(700)}
          label={firstColumn}
          value={groups.GroupFirstLine}
          flip={true}
          style={{
              background: "darkcyan",
            }}
        />
      </Row>
      <Row>
        <PercentBar
          {...{ betOn, canBet }}
          onClick={() => onSectorClick(801)}
          value={groups.Group13to24}
          label={secondDozen}
          style={{
              background: "firebrick",
            }}
        />
        <PercentBar
          {...{ betOn, canBet }}
          onClick={() => onSectorClick(701)}
          label={secondColumn}
          value={groups.GroupSecondLine}
          flip={true}
          style={{
              background: "darkcyan",
            }}
        />
      </Row>
      <Row>
        <PercentBar
          {...{ betOn, canBet }}
          onClick={() => onSectorClick(802)}
          value={groups.Group25to36}
          label={thirdDozen}
          style={{
              background: "firebrick",
            }}
        />
        <PercentBar
          {...{ betOn, canBet }}
          onClick={() => onSectorClick(702)}
          label={thirdColumn}
          value={groups.GroupThirdLine}
          flip={true}
          style={{
              background: "darkcyan",
            }}
        />
      </Row>
      {american && (
        <Row>
          <PercentBar
            {...{ betOn, canBet }}
            onClick={() => onSectorClick(137)}
            value={groups.DoubleZero}
            label="00"
            style={{
              background: "#384c33",
            }}
          />
          <PercentBar
            {...{ betOn, canBet }}
            onClick={() => onSectorClick(100)}
            value={groups.Zero}
            label="0"
            style={{
              background: "#384c33",
            }}
            flip={true}
          />
        </Row>
      )}
    </Container>
  );
};

StatsTable.propTypes = {
  groups: object,
  american: bool,
  onClick: func,
  canBet: bool,
};

StatsTable.defaultProps = {
  groups: {},
  onClick: () => {},
};

const mapStateToProps = applySpec({
  groups: groupStatisticsSelector,
  american: isAmericanRouletteSelector,
});

export default connect(mapStateToProps)(StatsTable);
