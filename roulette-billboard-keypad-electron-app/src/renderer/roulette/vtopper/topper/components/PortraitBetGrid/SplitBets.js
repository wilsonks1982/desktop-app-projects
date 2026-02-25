import React, { PureComponent, } from 'react';
import { func, bool, } from 'prop-types';

import { dlBets, } from './style';

class SplitBets extends PureComponent {

  static propTypes = {
    onPointerDown: func,
    onTouchStart: func,
    onClick: func,
    american: bool,
  };

  static defaultProps = {
    onPointerDown: () => {},
    onTouchStart: () => {},
    onClick: () => {},
  };

  render() {
    const { onClick, onPointerDown, onTouchStart, american, } = this.props;
    return (
      <g onClick={onClick} onPointerDown={onPointerDown} onTouchStart={onTouchStart}>
        {american ? (
          <g id="index-291" data-transform="178.6667 20.6667">
            <rect x="179" y="21" width="14" height="14" className={dlBets} />
          </g>
        ) : (
          <g id="index-200" data-transform="178.6667 20.6667">
            <rect x="179" y="21" width="14" height="14" className={dlBets} />
          </g>
        )}
        <g id="index-201" data-transform="178.6667 48.6667">
          <rect x="179" y="49" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-202" data-transform="178.6667 76.6667">
          <rect x="179" y="77" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-203" data-transform="178.6667 104.6667">
          <rect x="179" y="105" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-204" data-transform="178.6667 132.6667">
          <rect x="179" y="133" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-205" data-transform="178.6667 160.6667">
          <rect x="179" y="161" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-206" data-transform="178.6667 188.6667">
          <rect x="179" y="189" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-207" data-transform="178.6667 216.6667">
          <rect x="179" y="217" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-208" data-transform="178.6667 244.6667">
          <rect x="179" y="245" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-209" data-transform="178.6667 272.6667">
          <rect x="179" y="273" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-210" data-transform="178.6667 300.6667">
          <rect x="179" y="301" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-211" data-transform="178.6667 328.6667">
          <rect x="179" y="329" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-212" data-transform="152.6667 34.6667">
          <rect x="153" y="35" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-213" data-transform="152.6667 62.6667">
          <rect x="153" y="63" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-214" data-transform="152.6667 90.6667">
          <rect x="153" y="91" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-215" data-transform="152.6667 118.6667">
          <rect x="153" y="119" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-216" data-transform="152.6667 146.6667">
          <rect x="153" y="147" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-217" data-transform="152.6667 174.6667">
          <rect x="153" y="175" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-218" data-transform="152.6667 202.6667">
          <rect x="153" y="203" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-219" data-transform="152.6667 230.6667">
          <rect x="153" y="231" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-220" data-transform="152.6667 258.6667">
          <rect x="153" y="259" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-221" data-transform="152.6667 286.6667">
          <rect x="153" y="287" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-222" data-transform="152.6667 314.6667">
          <rect x="153" y="315" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-223" data-transform="152.6667 342.6667">
          <rect x="153" y="343" width="14" height="14" className={dlBets} />
        </g>
        {american ? (
          <g id="index-590" data-transform="126.6667 20.6667">
            <rect x="127" y="21" width="14" height="14" className={dlBets} />
          </g>
        ) : (
          <g id="index-224" data-transform="126.6667 20.6667">
            <rect x="127" y="21" width="14" height="14" className={dlBets} />
          </g>
        )}
        <g id="index-225" data-transform="126.6667 48.6667">
          <rect x="127" y="49" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-226" data-transform="126.6667 76.6667">
          <rect x="127" y="77" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-227" data-transform="126.6667 104.6667">
          <rect x="127" y="105" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-228" data-transform="126.6667 132.6667">
          <rect x="127" y="133" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-229" data-transform="126.6667 160.6667">
          <rect x="127" y="161" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-230" data-transform="126.6667 188.6667">
          <rect x="127" y="189" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-231" data-transform="126.6667 216.6667">
          <rect x="127" y="217" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-232" data-transform="126.6667 244.6667">
          <rect x="127" y="245" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-233" data-transform="126.6667 272.6667">
          <rect x="127" y="273" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-234" data-transform="126.6667 300.6667">
          <rect x="127" y="301" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-235" data-transform="126.6667 328.6667">
          <rect x="127" y="329" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-236" data-transform="100.6667 34.6667">
          <rect x="101" y="35" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-237" data-transform="100.6667 62.6667">
          <rect x="101" y="63" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-238" data-transform="100.6667 90.6667">
          <rect x="101" y="91" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-239" data-transform="100.6667 118.6667">
          <rect x="101" y="119" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-240" data-transform="100.6667 146.6667">
          <rect x="101" y="147" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-241" data-transform="100.6667 174.6667">
          <rect x="101" y="175" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-242" data-transform="100.6667 202.6667">
          <rect x="101" y="203" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-243" data-transform="100.6667 230.6667">
          <rect x="101" y="231" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-244" data-transform="100.6667 258.6667">
          <rect x="101" y="259" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-245" data-transform="100.6667 286.6667">
          <rect x="101" y="287" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-246" data-transform="100.6667 314.6667">
          <rect x="101" y="315" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-247" data-transform="100.6667 342.6667">
          <rect x="101" y="343" width="14" height="14" className={dlBets} />
        </g>
        {american ? (
          <g id="index-292" data-transform="74.7667 20.6667">
            <rect x="75.1" y="21" width="14" height="14" className={dlBets} />
          </g>
        ) : (
          <g id="index-248" data-transform="74.7667 20.6667">
            <rect x="75.1" y="21" width="14" height="14" className={dlBets} />
          </g>
        )}
        <g id="index-249" data-transform="74.7667 48.6667">
          <rect x="75.1" y="49" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-250" data-transform="74.7667 76.6667">
          <rect x="75.1" y="77" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-251" data-transform="74.7667 104.6667">
          <rect x="75.1" y="105" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-252" data-transform="74.7667 132.6667">
          <rect x="75.1" y="133" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-253" data-transform="74.7667 160.6667">
          <rect x="75.1" y="161" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-254" data-transform="74.7667 188.6667">
          <rect x="75.1" y="189" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-255" data-transform="74.7667 216.6667">
          <rect x="75.1" y="217" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-256" data-transform="74.7667 244.6667">
          <rect x="75.1" y="245" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-257" data-transform="74.7667 272.6667">
          <rect x="75.1" y="273" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-258" data-transform="74.7667 300.6667">
          <rect x="75.1" y="301" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-259" data-transform="74.7667 328.6667">
          <rect x="75.1" y="329" width="14" height="14" className={dlBets} />
        </g>
        {american && (
          <g id="index-290" data-transform="126.6667 6.6667">
            <rect className={dlBets} x="127" y="7" width="14" height="14" />
          </g>
        )}
        {american ? (
          <g id="index-592" data-transform="152.6667 20.6667">
            <rect x="153" y="21" width="14" height="14" className={dlBets} />
          </g>
        ) : (
          <g id="index-300" data-transform="152.6667 20.6667">
            <rect x="153" y="21" width="14" height="14" className={dlBets} />
          </g>
        )}
        {american ? (
          <g id="index-591" data-transform="100.6667 20.6667">
            <rect x="101" y="21" width="14" height="14" className={dlBets} />
          </g>
        ) : (
          <g id="index-301" data-transform="100.6667 20.6667">
            <rect x="101" y="21" width="14" height="14" className={dlBets} />
          </g>
        )}
        <g id="index-400" data-transform="152.6667 48.6667">
          <rect x="153" y="49" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-401" data-transform="152.6667 76.6667">
          <rect x="153" y="77" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-402" data-transform="152.6667 104.6667">
          <rect x="153" y="105" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-403" data-transform="152.6667 132.6667">
          <rect x="153" y="133" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-404" data-transform="152.6667 160.6667">
          <rect x="153" y="161" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-405" data-transform="152.6667 188.6667">
          <rect x="153" y="189" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-406" data-transform="152.6667 216.6667">
          <rect x="153" y="217" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-407" data-transform="152.6667 244.6667">
          <rect x="153" y="245" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-408" data-transform="152.6667 272.6667">
          <rect x="153" y="273" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-409" data-transform="152.6667 300.6667">
          <rect x="153" y="301" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-410" data-transform="152.6667 328.6667">
          <rect x="153" y="329" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-411" data-transform="100.6667 48.6667">
          <rect x="101" y="49" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-412" data-transform="100.6667 76.6667">
          <rect x="101" y="77" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-413" data-transform="100.6667 104.6667">
          <rect x="101" y="105" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-414" data-transform="100.6667 132.6667">
          <rect x="101" y="133" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-415" data-transform="100.6667 160.6667">
          <rect x="101" y="161" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-416" data-transform="100.6667 188.6667">
          <rect x="101" y="189" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-417" data-transform="100.6667 216.6667">
          <rect x="101" y="217" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-418" data-transform="100.6667 244.6667">
          <rect x="101" y="245" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-419" data-transform="100.6667 272.6667">
          <rect x="101" y="273" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-420" data-transform="100.6667 300.6667">
          <rect x="101" y="301" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-421" data-transform="100.6667 328.6667">
          <rect x="101" y="329" width="14" height="14" className={dlBets} />
        </g>
        {american ? (
          <g id="index-690" data-transform="48.2667 20.6667">
            <rect x="48.6" y="21" width="14" height="14" className={dlBets} />
          </g>
        ) : (
          <g id="index-422" data-transform="48.2667 20.6667">
            <rect x="48.6" y="21" width="14" height="14" className={dlBets} />
          </g>
        )}
        <g id="index-500" data-transform="48.2667 34.6667">
          <rect x="48.6" y="35" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-501" data-transform="48.2667 62.6667">
          <rect x="48.6" y="63" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-502" data-transform="48.2667 90.6667">
          <rect x="48.6" y="91" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-503" data-transform="48.2667 118.6667">
          <rect x="48.6" y="119" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-504" data-transform="48.2667 146.6667">
          <rect x="48.6" y="147" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-505" data-transform="48.2667 174.6667">
          <rect x="48.6" y="175" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-506" data-transform="48.2667 202.6667">
          <rect x="48.6" y="203" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-507" data-transform="48.2667 230.6667">
          <rect x="48.6" y="231" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-508" data-transform="48.2667 258.6667">
          <rect x="48.6" y="259" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-509" data-transform="48.2667 286.6667">
          <rect x="48.6" y="287" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-510" data-transform="48.2667 314.6667">
          <rect x="48.6" y="315" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-511" data-transform="48.2667 342.6667">
          <rect x="48.6" y="343" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-600" data-transform="48.2667 48.6667">
          <rect x="48.6" y="49" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-601" data-transform="48.2667 76.6667">
          <rect x="48.6" y="77" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-602" data-transform="48.2667 104.6667">
          <rect x="48.6" y="105" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-603" data-transform="48.2667 132.6667">
          <rect x="48.6" y="133" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-604" data-transform="48.2667 160.6667">
          <rect x="48.6" y="161" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-605" data-transform="48.2667 188.6667">
          <rect x="48.6" y="189" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-606" data-transform="48.2667 216.6667">
          <rect x="48.6" y="217" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-607" data-transform="48.2667 244.6667">
          <rect x="48.6" y="245" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-608" data-transform="48.2667 272.6667">
          <rect x="48.6" y="273" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-609" data-transform="48.2667 300.6667">
          <rect x="48.6" y="301" width="14" height="14" className={dlBets} />
        </g>
        <g id="index-610" data-transform="48.2667 328.6667">
          <rect x="48.6" y="329" width="14" height="14" className={dlBets} />
        </g>
      </g>
    );
  }

}

export default SplitBets;
