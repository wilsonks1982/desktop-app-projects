import React from 'react';
import { array, } from 'prop-types';

import { dlBets, SectorChipsContainer, } from '../style';

const Chips = ({ sectorChips, }) => (
  <g id="chips-positions">
    <circle id="chip_126" cx="79.5" cy="28.7" r="4" className={dlBets} />
    <circle id="chip_103" cx="52.4" cy="35.7" r="4" className={dlBets} />
    <circle id="chip_135" cx="37.1" cy="51.7" r="4" className={dlBets} />
    <circle id="chip_112" cx="34.4" cy="71.7" r="4" className={dlBets} />
    <circle id="chip_128" cx="34.4" cy="96.2" r="4" className={dlBets} />
    <circle id="chip_107" cx="34.4" cy="122.8" r="4" className={dlBets} />
    <circle id="chip_129" cx="34.5" cy="149.8" r="4" className={dlBets} />
    <circle id="chip_118" cx="34.4" cy="176.3" r="4" className={dlBets} />
    <circle id="chip_122" cx="34.4" cy="203" r="4" className={dlBets} />
    <circle id="chip_109" cx="34.4" cy="229.7" r="4" className={dlBets} />
    <circle id="chip_131" cx="34.4" cy="256.4" r="4" className={dlBets} />
    <circle id="chip_114" cx="34.4" cy="283.1" r="4" className={dlBets} />
    <circle id="chip_120" cx="34.4" cy="309.8" r="4" className={dlBets} />
    <circle id="chip_101" cx="34.4" cy="336.6" r="4" className={dlBets} />
    <circle id="chip_133" cx="34.4" cy="363.3" r="4" className={dlBets} />
    <circle id="chip_116" cx="34.4" cy="390" r="4" className={dlBets} />
    <circle id="chip_124" cx="34.4" cy="416.7" r="4" className={dlBets} />
    <circle id="chip_105" cx="40" cy="439.1" r="4" className={dlBets} />
    <circle id="chip_110" cx="63.9" cy="455.1" r="4" className={dlBets} />
    <circle id="chip_123" cx="95.8" cy="455.1" r="4" className={dlBets} />
    <circle id="chip_108" cx="120.2" cy="439.1" r="4" className={dlBets} />
    <circle id="chip_130" cx="125.6" cy="416.7" r="4" className={dlBets} />
    <circle id="chip_111" cx="125.6" cy="390" r="4" className={dlBets} />
    <circle id="chip_136" cx="125.6" cy="363.3" r="4" className={dlBets} />
    <circle id="chip_113" cx="125.6" cy="336.6" r="4" className={dlBets} />
    <circle id="chip_127" cx="125.6" cy="309.8" r="4" className={dlBets} />
    <circle id="chip_106" cx="125.6" cy="283.1" r="4" className={dlBets} />
    <circle id="chip_134" cx="125.6" cy="256.4" r="4" className={dlBets} />
    <circle id="chip_117" cx="125.6" cy="229.7" r="4" className={dlBets} />
    <circle id="chip_125" cx="125.6" cy="203" r="4" className={dlBets} />
    <circle id="chip_102" cx="125.6" cy="176.3" r="4" className={dlBets} />
    <circle id="chip_121" cx="125.6" cy="149.6" r="4" className={dlBets} />
    <circle id="chip_104" cx="125.6" cy="122.8" r="4" className={dlBets} />
    <circle id="chip_119" cx="125.7" cy="96.2" r="4" className={dlBets} />
    <circle id="chip_115" cx="125.6" cy="71.8" r="4" className={dlBets} />
    <circle id="chip_132" cx="123" cy="51.7" r="4" className={dlBets} />
    <circle id="chip_100" cx="107.3" cy="35.7" r="4" className={dlBets} />
    <SectorChipsContainer>
      <circle id="chip_1000" cx="80" cy="390" r="4" className={dlBets} />
      <circle id="chip_1001" cx="80" cy="264" r="4" className={dlBets} />
      <circle id="chip_1002" cx="80" cy="150" r="4" className={dlBets} />
      <circle id="chip_1003" cx="80" cy="66" r="4" className={dlBets} />
      {sectorChips}
    </SectorChipsContainer>
  </g>
);

Chips.propTypes = {
  sectorChips: array,
};

export default Chips;
