import React, { Suspense, lazy } from "react";
import { string, arrayOf, shape, func, object, node, bool } from "prop-types";
import { Icon, Tooltip } from "../../primitives";
import { cx } from "@emotion/css";
import lobbyIcon from "./assets/lobby-icon.svg";
import arrowDown from "./assets/arrow-down.svg";
import {
  StyledHeader,
  Logo,
  TableName,
  Toolbar,
  LeftWrapper,
  spaceBetweenWrapper,
  RightWrapper,
  TableNameLimitsWrapper,
  LimitsWrapper,
  LimitsHeader,
  LimitsBody,
  LobbyButton,
  lobbyButtonIcon,
  LobbyButtonLabel,
  Label,
  createAnimated,
  highlighted,
  lobbyButtonEffect,
  ArrowWrapper,
  TipsButton,
  PayoutsContainer,
  openLimitsClassName,
  closeLimitsClassName,
} from "./style";
var Jackpot = /*#__PURE__*/ lazy(function () {
  return import("../Jackpot/Jackpot");
});
var iconStyle = {
  margin: "17px 12px",
  cursor: "pointer",
};

var showMiniLobbyArrow = function showMiniLobbyArrow(miniLobby) {
  return /*#__PURE__*/ React.createElement(
    ArrowWrapper,
    {
      miniLobby: miniLobby,
    },
    /*#__PURE__*/ React.createElement(Icon, {
      svg: arrowDown,
      size: 10,
      disabled: true,
    })
  );
};

const Header = function Header(props) {

  const {
    logo,
    tableName,
    icons = [],
    limits = {},
    style,
    className,
    onLobbyToggle = () => {},
    showMiniLobby,
    lobbyButtonLabel,
    // showJackpot = false,
    // jackpotProps,
    // showTips,
    // tipsPropsObj
  } = props


  return (
    <StyledHeader style={style} className={className}>
      <div>
        <LeftWrapper className={logo && spaceBetweenWrapper}>
          {logo && <Logo style={{backgroundImage: `url(${logo})`}}></Logo>}
          <TableNameLimitsWrapper>
            <TableName>{tableName}</TableName>
            <LimitsWrapper>
              <LimitsHeader data-e2e={"limits"} onClick={limits.onClick}>
                  <Label>{`${limits.min}-${limits.max}`}</Label>
                  <Icon {...(typeof limits.icon == "string") ? {svg: limits.icon, } : {...limits.icon, size: '32px'}}></Icon>
              </LimitsHeader>
            </LimitsWrapper>
          </TableNameLimitsWrapper>
        </LeftWrapper>
        <LimitsBody>
          <PayoutsContainer className={cx({[openLimitsClassName]: limits.isOpen, [closeLimitsClassName]: !limits.isOpen})}>
            {limits.body}
          </PayoutsContainer>
        </LimitsBody>
      </div>
      <RightWrapper >
        <Toolbar>
          {icons.map((item, index) => {
            const {
              tooltip, 
              animate,
              fillColor,
              active,
              onMouseEnter: _onMouseEnter = () => {},
              onMouseLeave: _onMouseLeave = () => {},
              ...icon
            } = item

            return (
              <Tooltip {...tooltip} key={index}>
                {({ targetRef, ...callbacks }) => (
                <Icon
                  innerRef={targetRef}
                  size={46}
                  className={cx({...icon.className, [createAnimated(fillColor)]:  !active && animate, [highlighted]: active, })}
                  style={{...icon.style, ...iconStyle, }}
                  {...icon}
                  {...callbacks}
                  onMouseEnter={() => {_onMouseEnter(); callbacks.onMouseEnter();}}
                  onMouseLeave={() => {_onMouseLeave(); callbacks.onMouseLeave()}}
                />
                )}
              </Tooltip>
            )
          })}
        </Toolbar>
      </RightWrapper>
    </StyledHeader>
  )

};


export default Header;
