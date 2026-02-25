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
          <g id="index-291" data-transform="29.2667 12.8667">
            <path d="M27.6,11.2h18v18h-18L27.6,11.2z" className={dlBets} />
          </g>
        ) : (
          <g id="index-200" data-transform="29.2667 12.8667">
            <path d="M27.6,11.2h18v18h-18L27.6,11.2z" className={dlBets} />
          </g>
        )}
        <g id="index-201" data-transform="65.2667 12.8667">
          <path id="path" d="M63.6,11.2h18v18h-18V11.2z" className={dlBets} />
        </g>
        <g id="index-202" data-transform="101.2667 12.8667">
          <path d="M99.6,11.2h18v18h-18V11.2z" className={dlBets} />
        </g>
        <g id="index-203" data-transform="137.2667 12.8667">
          <path d="M135.6,11.2h18v18h-18V11.2z" className={dlBets} />
        </g>
        <g id="index-204" data-transform="173.2667 12.8667">
          <path d="M171.6,11.2h18v18h-18V11.2z" className={dlBets} />
        </g>
        <g id="index-205" data-transform="209.2667 12.8667">
          <path d="M207.6,11.2h18v18h-18V11.2z" className={dlBets} />
        </g>
        <g id="index-206" data-transform="245.2667 12.8667">
          <path d="M243.6,11.2h18v18h-18V11.2z" className={dlBets} />
        </g>
        <g id="index-207" data-transform="281.2667 12.8667">
          <path d="M279.6,11.2h18v18h-18V11.2z" className={dlBets} />
        </g>
        <g id="index-208" data-transform="317.2667 12.8667">
          <path d="M315.6,11.2h18v18h-18V11.2z" className={dlBets} />
        </g>
        <g id="index-209" data-transform="353.2667 12.8667">
          <path d="M351.6,11.2h18v18h-18V11.2z" className={dlBets} />
        </g>
        <g id="index-210" data-transform="389.2667 12.8667">
          <path d="M387.6,11.2h18v18h-18V11.2z" className={dlBets} />
        </g>
        <g id="index-211" data-transform="425.2667 12.8667">
          <path d="M423.6,11.2h18v18h-18V11.2z" className={dlBets} />
        </g>
        <g id="index-212" data-transform="47.2667 32.8667">
          <path d="M45.6,31.2h18v18h-18V31.2z" className={dlBets} />
        </g>
        <g id="index-213" data-transform="83.2667 32.8667">
          <path d="M81.6,31.2h18v18h-18V31.2z" className={dlBets} />
        </g>
        <g id="index-214" data-transform="119.2667 32.8667">
          <path d="M117.6,31.2h18v18h-18L117.6,31.2z" className={dlBets} />
        </g>
        <g id="index-215" data-transform="155.2667 32.8667">
          <path d="M153.6,31.2h18v18h-18V31.2z" className={dlBets} />
        </g>
        <g id="index-216" data-transform="191.2667 32.8667">
          <path d="M189.6,31.2h18v18h-18V31.2z" className={dlBets} />
        </g>
        <g id="index-217" data-transform="227.2667 32.8667">
          <path d="M225.6,31.2h18v18h-18V31.2z" className={dlBets} />
        </g>
        <g id="index-218" data-transform="263.2667 32.8667">
          <path d="M261.6,31.2h18v18h-18V31.2z" className={dlBets} />
        </g>
        <g id="index-219" data-transform="299.2667 32.8667">
          <path d="M297.6,31.2h18v18h-18V31.2z" className={dlBets} />
        </g>
        <g id="index-220" data-transform="335.2667 32.8667">
          <path d="M333.6,31.2h18v18h-18V31.2z" className={dlBets} />
        </g>
        <g id="index-221" data-transform="371.2667 32.8667">
          <path d="M369.6,31.2h18v18h-18V31.2z" className={dlBets} />
        </g>
        <g id="index-222" data-transform="407.2667 32.8667">
          <path d="M405.6,31.2h18v18h-18V31.2z" className={dlBets} />
        </g>
        <g id="index-223" data-transform="443.2667 32.8667">
          <path d="M441.6,31.2h18v18h-18V31.2z" className={dlBets} />
        </g>
        {american ? (
          <g id="index-590" data-transform="29.2667 52.8667">
            <path d="M27.6,51.2h18v18h-18L27.6,51.2z" className={dlBets} />
          </g>
        ) : (
          <g id="index-224" data-transform="29.2667 52.8667">
            <path d="M27.6,51.2h18v18h-18L27.6,51.2z" className={dlBets} />
          </g>
        )}
        <g id="index-225" data-transform="65.2667 52.8667">
          <path d="M63.6,51.2h18v18h-18V51.2z" className={dlBets} />
        </g>
        <g id="index-226" data-transform="101.2667 52.8667">
          <path d="M99.6,51.2h18v18h-18V51.2z" className={dlBets} />
        </g>
        <g id="index-227" data-transform="137.2667 52.8667">
          <path d="M135.6,51.2h18v18h-18V51.2z" className={dlBets} />
        </g>
        <g id="index-228" data-transform="173.2667 52.8667">
          <path d="M171.6,51.2h18v18h-18V51.2z" className={dlBets} />
        </g>
        <g id="index-229" data-transform="209.2667 52.8667">
          <path d="M207.6,51.2h18v18h-18V51.2z" className={dlBets} />
        </g>
        <g id="index-230" data-transform="245.2667 52.8667">
          <path d="M243.6,51.2h18v18h-18V51.2z" className={dlBets} />
        </g>
        <g id="index-231" data-transform="281.2667 52.8667">
          <path d="M279.6,51.2h18v18h-18V51.2z" className={dlBets} />
        </g>
        <g id="index-232" data-transform="317.2667 52.8667">
          <path d="M315.6,51.2h18v18h-18V51.2z" className={dlBets} />
        </g>
        <g id="index-233" data-transform="353.2667 52.8667">
          <path d="M351.6,51.2h18v18h-18V51.2z" className={dlBets} />
        </g>
        <g id="index-234" data-transform="389.2667 52.8667">
          <path d="M387.6,51.2h18v18h-18V51.2z" className={dlBets} />
        </g>
        <g id="index-235" data-transform="425.2667 52.8667">
          <path d="M423.6,51.2h18v18h-18V51.2z" className={dlBets} />
        </g>
        <g id="index-236" data-transform="47.2667 72.8667">
          <path d="M45.6,71.2h18v18h-18V71.2z" className={dlBets} />
        </g>
        <g id="index-237" data-transform="83.2667 72.8667">
          <path d="M81.6,71.2h18v18h-18V71.2z" className={dlBets} />
        </g>
        <g id="index-238" data-transform="119.2667 72.8667">
          <path d="M117.6,71.2h18v18h-18L117.6,71.2z" className={dlBets} />
        </g>
        <g id="index-239" data-transform="155.2667 72.8667">
          <path d="M153.6,71.2h18v18h-18V71.2z" className={dlBets} />
        </g>
        <g id="index-240" data-transform="191.2667 72.8667">
          <path d="M189.6,71.2h18v18h-18V71.2z" className={dlBets} />
        </g>
        <g id="index-241" data-transform="227.2667 72.8667">
          <path d="M225.6,71.2h18v18h-18V71.2z" className={dlBets} />
        </g>
        <g id="index-242" data-transform="263.2667 72.8667">
          <path d="M261.6,71.2h18v18h-18V71.2z" className={dlBets} />
        </g>
        <g id="index-243" data-transform="299.2667 72.8667">
          <path d="M297.6,71.2h18v18h-18V71.2z" className={dlBets} />
        </g>
        <g id="index-244" data-transform="335.2667 72.8667">
          <path d="M333.6,71.2h18v18h-18V71.2z" className={dlBets} />
        </g>
        <g id="index-245" data-transform="371.2667 72.8667">
          <path d="M369.6,71.2h18v18h-18V71.2z" className={dlBets} />
        </g>
        <g id="index-246" data-transform="407.2667 72.8667">
          <path d="M405.6,71.2h18v18h-18V71.2z" className={dlBets} />
        </g>
        <g id="index-247" data-transform="443.2667 72.8667">
          <path d="M441.6,71.2h18v18h-18V71.2z" className={dlBets} />
        </g>
        {american ? (
          <g id="index-292" data-transform="29.2667 92.8667">
            <path d="M27.6,91.2h18v18h-18L27.6,91.2z" className={dlBets} />
          </g>
        ) : (
          <g id="index-248" data-transform="29.2667 92.8667">
            <path d="M27.6,91.2h18v18h-18L27.6,91.2z" className={dlBets} />
          </g>
        )}
        <g id="index-249" data-transform="65.2667 92.8667">
          <path d="M63.6,91.2h18v18h-18V91.2z" className={dlBets} />
        </g>
        <g id="index-250" data-transform="101.2667 92.8667">
          <path d="M99.6,91.2h18v18h-18V91.2z" className={dlBets} />
        </g>
        <g id="index-251" data-transform="137.2667 92.8667">
          <path d="M135.6,91.2h18v18h-18V91.2z" className={dlBets} />
        </g>
        <g id="index-252" data-transform="173.2667 92.8667">
          <path d="M171.6,91.2h18v18h-18V91.2z" className={dlBets} />
        </g>
        <g id="index-253" data-transform="209.2667 92.8667">
          <path d="M207.6,91.2h18v18h-18V91.2z" className={dlBets} />
        </g>
        <g id="index-254" data-transform="245.2667 92.8667">
          <path d="M243.6,91.2h18v18h-18V91.2z" className={dlBets} />
        </g>
        <g id="index-255" data-transform="281.2667 92.8667">
          <path d="M279.6,91.2h18v18h-18V91.2z" className={dlBets} />
        </g>
        <g id="index-256" data-transform="317.2667 92.8667">
          <path d="M315.6,91.2h18v18h-18V91.2z" className={dlBets} />
        </g>
        <g id="index-257" data-transform="353.2667 92.8667">
          <path d="M351.6,91.2h18v18h-18V91.2z" className={dlBets} />
        </g>
        <g id="index-258" data-transform="389.2667 92.8667">
          <path d="M387.6,91.2h18v18h-18V91.2z" className={dlBets} />
        </g>
        <g id="index-259" data-transform="425.2667 92.8667">
          <path d="M423.6,91.2h18v18h-18V91.2z" className={dlBets} />
        </g>
        {american && (
          <g id="index-290" data-transform="11.2667 52.8667">
            <path className={dlBets} d="M9.6,51.2h18v18h-18V51.2z" />
          </g>
        )}
        {american ? (
          <g id="index-592" data-transform="29.2667 32.8667">
            <path d="M27.6,31.2h18v18h-18L27.6,31.2z" className={dlBets} />
          </g>
        ) : (
          <g id="index-300" data-transform="29.2667 32.8667">
            <path d="M27.6,31.2h18v18h-18L27.6,31.2z" className={dlBets} />
          </g>
        )}
        {american ? (
          <g id="index-591" data-transform="29.2667 72.8667">
            <path d="M27.6,71.2h18v18h-18L27.6,71.2z" className={dlBets} />
          </g>
        ) : (
          <g id="index-301" data-transform="29.2667 72.8667">
            <path d="M27.6,71.2h18v18h-18L27.6,71.2z" className={dlBets} />
          </g>
        )}
        <g id="index-400" data-transform="65.2667 32.8667">
          <path d="M63.6,31.2h18v18h-18V31.2z" className={dlBets} />
        </g>
        <g id="index-401" data-transform="101.2667 32.8667">
          <path d="M99.6,31.2h18v18h-18V31.2z" className={dlBets} />
        </g>
        <g id="index-402" data-transform="137.2667 32.8667">
          <path d="M135.6,31.2h18v18h-18V31.2z" className={dlBets} />
        </g>
        <g id="index-403" data-transform="173.2667 32.8667">
          <path d="M171.6,31.2h18v18h-18V31.2z" className={dlBets} />
        </g>
        <g id="index-404" data-transform="209.2667 32.8667">
          <path d="M207.6,31.2h18v18h-18V31.2z" className={dlBets} />
        </g>
        <g id="index-405" data-transform="245.2667 32.8667">
          <path d="M243.6,31.2h18v18h-18V31.2z" className={dlBets} />
        </g>
        <g id="index-406" data-transform="281.2667 32.8667">
          <path d="M279.6,31.2h18v18h-18V31.2z" className={dlBets} />
        </g>
        <g id="index-407" data-transform="317.2667 32.8667">
          <path d="M315.6,31.2h18v18h-18V31.2z" className={dlBets} />
        </g>
        <g id="index-408" data-transform="353.2667 32.8667">
          <path d="M351.6,31.2h18v18h-18V31.2z" className={dlBets} />
        </g>
        <g id="index-409" data-transform="389.2667 32.8667">
          <path d="M387.6,31.2h18v18h-18V31.2z" className={dlBets} />
        </g>
        <g id="index-410" data-transform="425.2667 32.8667">
          <path d="M423.6,31.2h18v18h-18V31.2z" className={dlBets} />
        </g>
        <g id="index-411" data-transform="65.2667 72.8667">
          <path d="M63.6,71.2h18v18h-18V71.2z" className={dlBets} />
        </g>
        <g id="index-412" data-transform="101.2667 72.8667">
          <path d="M99.6,71.2h18v18h-18V71.2z" className={dlBets} />
        </g>
        <g id="index-413" data-transform="137.2667 72.8667">
          <path d="M135.6,71.2h18v18h-18V71.2z" className={dlBets} />
        </g>
        <g id="index-414" data-transform="173.2667 72.8667">
          <path d="M171.6,71.2h18v18h-18V71.2z" className={dlBets} />
        </g>
        <g id="index-415" data-transform="209.2667 72.8667">
          <path d="M207.6,71.2h18v18h-18V71.2z" className={dlBets} />
        </g>
        <g id="index-416" data-transform="245.2667 72.8667">
          <path d="M243.6,71.2h18v18h-18V71.2z" className={dlBets} />
        </g>
        <g id="index-417" data-transform="281.2667 72.8667">
          <path d="M279.6,71.2h18v18h-18V71.2z" className={dlBets} />
        </g>
        <g id="index-418" data-transform="317.2667 72.8667">
          <path d="M315.6,71.2h18v18h-18V71.2z" className={dlBets} />
        </g>
        <g id="index-419" data-transform="353.2667 72.8667">
          <path d="M351.6,71.2h18v18h-18V71.2z" className={dlBets} />
        </g>
        <g id="index-420" data-transform="389.2667 72.8667">
          <path d="M387.6,71.2h18v18h-18V71.2z" className={dlBets} />
        </g>
        <g id="index-421" data-transform="425.2667 72.8667">
          <path d="M423.6,71.2h18v18h-18V71.2z" className={dlBets} />
        </g>
        {american ? (
          <g id="index-690" data-transform="29.2667 112.8667">
            <path d="M27.6,111.2h18v18h-18L27.6,111.2z" className={dlBets} />
          </g>
        ) : (
          <g id="index-422" data-transform="29.2667 112.8667">
            <path d="M27.6,111.2h18v18h-18L27.6,111.2z" className={dlBets} />
          </g>
        )}
        <g id="index-500" data-transform="47.2667 112.8667">
          <path d="M45.6,111.2h18v18h-18V111.2z" className={dlBets} />
        </g>
        <g id="index-501" data-transform="83.2667 112.8667">
          <path d="M81.6,111.2h18v18h-18V111.2z" className={dlBets} />
        </g>
        <g id="index-502" data-transform="119.2667 112.8667">
          <path d="M117.6,111.2h18v18h-18L117.6,111.2z" className={dlBets} />
        </g>
        <g id="index-503" data-transform="155.2667 112.8667">
          <path d="M153.6,111.2h18v18h-18V111.2z" className={dlBets} />
        </g>
        <g id="index-504" data-transform="191.2667 112.8667">
          <path d="M189.6,111.2h18v18h-18V111.2z" className={dlBets} />
        </g>
        <g id="index-505" data-transform="227.2667 112.8667">
          <path d="M225.6,111.2h18v18h-18V111.2z" className={dlBets} />
        </g>
        <g id="index-506" data-transform="263.2667 112.8667">
          <path d="M261.6,111.2h18v18h-18V111.2z" className={dlBets} />
        </g>
        <g id="index-507" data-transform="299.2667 112.8667">
          <path d="M297.6,111.2h18v18h-18V111.2z" className={dlBets} />
        </g>
        <g id="index-508" data-transform="335.2667 112.8667">
          <path d="M333.6,111.2h18v18h-18V111.2z" className={dlBets} />
        </g>
        <g id="index-509" data-transform="371.2667 112.8667">
          <path d="M369.6,111.2h18v18h-18V111.2z" className={dlBets} />
        </g>
        <g id="index-510" data-transform="407.2667 112.8667">
          <path d="M405.6,111.2h18v18h-18V111.2z" className={dlBets} />
        </g>
        <g id="index-511" data-transform="443.2667 112.8667">
          <path d="M441.6,111.2h18v18h-18V111.2z" className={dlBets} />
        </g>
        <g id="index-600" data-transform="65.2667 112.8667">
          <path d="M63.6,111.2h18v18h-18V111.2z" className={dlBets} />
        </g>
        <g id="index-601" data-transform="101.2667 112.8667">
          <path d="M99.6,111.2h18v18h-18V111.2z" className={dlBets} />
        </g>
        <g id="index-602" data-transform="137.2667 112.8667">
          <path d="M135.6,111.2h18v18h-18V111.2z" className={dlBets} />
        </g>
        <g id="index-603" data-transform="173.2667 112.8667">
          <path d="M171.6,111.2h18v18h-18V111.2z" className={dlBets} />
        </g>
        <g id="index-604" data-transform="209.2667 112.8667">
          <path d="M207.6,111.2h18v18h-18V111.2z" className={dlBets} />
        </g>
        <g id="index-605" data-transform="245.2667 112.8667">
          <path d="M243.6,111.2h18v18h-18V111.2z" className={dlBets} />
        </g>
        <g id="index-606" data-transform="281.2667 112.8667">
          <path d="M279.6,111.2h18v18h-18V111.2z" className={dlBets} />
        </g>
        <g id="index-607" data-transform="317.2667 112.8667">
          <path d="M315.6,111.2h18v18h-18V111.2z" className={dlBets} />
        </g>
        <g id="index-608" data-transform="353.2667 112.8667">
          <path d="M351.6,111.2h18v18h-18V111.2z" className={dlBets} />
        </g>
        <g id="index-609" data-transform="389.2667 112.8667">
          <path d="M387.6,111.2h18v18h-18V111.2z" className={dlBets} />
        </g>
        <g id="index-610" data-transform="425.2667 112.8667">
          <path d="M423.6,111.2h18v18h-18V111.2z" className={dlBets} />
        </g>
      </g>
    );
  }

}

export default SplitBets;
