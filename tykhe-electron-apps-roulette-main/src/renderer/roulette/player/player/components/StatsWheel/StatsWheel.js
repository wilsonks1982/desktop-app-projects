import React, { Component, } from 'react';
import {
  array, bool, func, number,
} from 'prop-types';
import { connect, } from 'react-redux';
import { cx, } from '@emotion/css';
import { State, Compose, } from 'react-powerplug';
import { Bowser, } from '../../../tykhe/primitives';
import {
  applySpec, compose, last, prop, find, equals,
} from 'ramda';
import { theme, } from '../../../tykhe/bootstrap';
import { statsWheelNumbersSelector, gameResultsSelector, } from '../../store/selectors';
import { getNumberIndex, } from '../../util/betUtils';

import { NUMBERS, } from './constants';

import StatsHotAndCold from '../StatsHotAndCold/StatsHotAndCold';
import WheelSection from './WheelSection';

import {
  Container,
  mobileContainerClassName,
  desktopWheelClassName,
  HotNumbers,
  ColdNumbers,
  WheelContainer,
  Wheel,
  idleWheel,
  count,
  times,
} from './style';


const { palette, } = theme;
const getLastWinningNumberObject = (no) => find(
  compose(
    equals(no),
    prop('number')
  )
);
class StatsWheel extends Component {

  state = { mounted: false, };

  componentDidMount() {
    this.setState({
      mounted: true,
    });
  }

  render() {
    const { numbers, active, idle, className, onMouseEnter, onSectionClick, } = this.props;

    const activeObj = getLastWinningNumberObject(active)(numbers);
    return (
      <Compose components={[ <State key="state" initial={{ active: activeObj, controlled: true, }} />, Bowser, ]}>
        {({ state, setState, }, { isHandheld, }) => (
          <Container
            className={cx({ [mobileContainerClassName]: isHandheld, }, className)}
            onMouseLeave={() => setState({ controlled: true, active: getLastWinningNumberObject(active)(numbers), })}
          >
            {/* <HotNumbers>
              <StatsHotAndCold type="hot" disabled={true} />
            </HotNumbers> */}
            <WheelContainer>
              <Wheel className={cx({ [idleWheel]: idle, [desktopWheelClassName]: !isHandheld, })}>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300" width="100%" height="100%">
                  <defs>
                    <clipPath id="a">
                      <path d="M149.88,150.36l10.2-128.3a112.63,112.63,0,0,0-20.2,0Z" />
                    </clipPath>
                    <linearGradient
                      id="c"
                      x1="149.76"
                      x2="149.98"
                      y1="150.85"
                      y2="21.35"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop offset="0" stopColor="#493f4f" stopOpacity="0.6" />
                      <stop offset="0.18" stopColor="#242740" />
                      <stop offset="0.73" stopColor="#242740" stopOpacity="0" />
                      <stop offset="1" stopColor="#242740" stopOpacity="0" />
                    </linearGradient>
                    <clipPath id="d">
                      <path d="M149.88,150.36,180,25.23a112.33,112.33,0,0,0-19.95-3.17Z" />
                    </clipPath>
                    <linearGradient
                      id="f"
                      x1="149.76"
                      x2="149.98"
                      y1="150.85"
                      y2="21.35"
                      gradientTransform="translate(25.37 -21.6) rotate(9)"
                    />
                  </defs>
                  <circle cx="150" cy="150" r="143" style={{ fill: palette.primary, }} />
                  {this.state.mounted
                    && numbers.map((section, index) => (
                      <WheelSection
                        key={section.number}
                        {...section}
                        index={index}
                        active={state.controlled ? activeObj : state.active || section.active}
                        width={360 / numbers.length}
                        onClick={() => onSectionClick(getNumberIndex(section.number))}
                        onMouseEnter={(e, no) => {
                          setState({
                            active: no,
                            controlled: false,
                          });
                          onMouseEnter(e, no);
                        }}
                      />
                    ))}
                  {/* <WheelSections onMouseEnter={onMouseEnter} /> */}
                  <circle cx="150" cy="150" r="20" style={{ fill: palette.primary, }} />
                  <text className={count} textAnchor="middle" x="50%" y="50%">
                    {(state.controlled ? activeObj || {} : state.active || {}).count}
                  </text>
                  <text className={times} textAnchor="middle" x="50%" y="50%" transform="translate(0 8)">
                    {(state.controlled ? activeObj : state.active) && 'TIMES'}
                  </text>
                </svg>
              </Wheel>
            </WheelContainer>
            {/* <ColdNumbers>
              <StatsHotAndCold type="cold" disabled={true} />
            </ColdNumbers> */}
          </Container>
        )}
      </Compose>
    );
  }

}

StatsWheel.propTypes = {
  numbers: array,
  active: number,
  idle: bool,
  onMouseEnter: func,
  onSectionClick: func,
};

StatsWheel.defaultProps = {
  numbers: NUMBERS,
  onMouseEnter: () => {},
  onSectionClick: () => {},
};

const mapStateToProps = applySpec({
  numbers: statsWheelNumbersSelector,
  active: compose(
    prop('WinningNumber'),
    last,
    gameResultsSelector
  ),
});
export default connect(mapStateToProps)(StatsWheel);
