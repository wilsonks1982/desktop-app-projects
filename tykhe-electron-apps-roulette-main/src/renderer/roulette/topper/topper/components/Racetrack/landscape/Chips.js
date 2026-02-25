import React from 'react';
import { array, } from 'prop-types';

import { dlBets, SectorChipsContainer, } from '../style';

const Chips = ({ sectorChips, }) => (
  <g id="chips-positions">
    <circle id="chip_126" className={dlBets} cx="479.8" cy="65.8" r="4" />
    <circle id="chip_103" className={dlBets} cx="473" cy="44.3" r="4" />
    <circle id="chip_135" className={dlBets} cx="454.9" cy="30.6" r="4" />
    <circle id="chip_112" className={dlBets} cx="434.3" cy="28.6" r="4" />
    <circle id="chip_128" className={dlBets} cx="408.8" cy="28.6" r="4" />
    <circle id="chip_107" className={dlBets} cx="380.8" cy="28.6" r="4" />
    <circle id="chip_129" className={dlBets} cx="352.8" cy="28.6" r="4" />
    <circle id="chip_118" className={dlBets} cx="324.8" cy="28.6" r="4" />
    <circle id="chip_122" className={dlBets} cx="296.8" cy="28.6" r="4" />
    <circle id="chip_109" className={dlBets} cx="268.8" cy="28.6" r="4" />
    <circle id="chip_131" className={dlBets} cx="240.8" cy="28.6" r="4" />
    <circle id="chip_114" className={dlBets} cx="212.8" cy="28.6" r="4" />
    <circle id="chip_120" className={dlBets} cx="184.8" cy="28.6" r="4" />
    <circle id="chip_101" className={dlBets} cx="156.8" cy="28.6" r="4" />
    <circle id="chip_133" className={dlBets} cx="128.8" cy="28.6" r="4" />
    <circle id="chip_116" className={dlBets} cx="100.8" cy="28.6" r="4" />
    <circle id="chip_124" className={dlBets} cx="72.8" cy="28.6" r="4" />
    <circle id="chip_105" className={dlBets} cx="48.8" cy="33" r="4" />
    <circle id="chip_110" className={dlBets} cx="31.8" cy="53.8" r="4" />
    <circle id="chip_123" className={dlBets} cx="31.4" cy="77.7" r="4" />
    <circle id="chip_108" className={dlBets} cx="48.8" cy="99.4" r="4" />
    <circle id="chip_130" className={dlBets} cx="72.8" cy="103.8" r="4" />
    <circle id="chip_111" className={dlBets} cx="100.8" cy="103.8" r="4" />
    <circle id="chip_136" className={dlBets} cx="128.8" cy="103.8" r="4" />
    <circle id="chip_113" className={dlBets} cx="156.8" cy="103.8" r="4" />
    <circle id="chip_127" className={dlBets} cx="184.8" cy="103.8" r="4" />
    <circle id="chip_106" className={dlBets} cx="212.8" cy="103.8" r="4" />
    <circle id="chip_134" className={dlBets} cx="240.8" cy="103.8" r="4" />
    <circle id="chip_117" className={dlBets} cx="268.8" cy="103.8" r="4" />
    <circle id="chip_125" className={dlBets} cx="296.8" cy="103.8" r="4" />
    <circle id="chip_102" className={dlBets} cx="324.8" cy="103.8" r="4" />
    <circle id="chip_121" className={dlBets} cx="352.8" cy="103.8" r="4" />
    <circle id="chip_104" className={dlBets} cx="380.8" cy="103.8" r="4" />
    <circle id="chip_119" className={dlBets} cx="408.8" cy="103.8" r="4" />
    <circle id="chip_115" className={dlBets} cx="434.3" cy="103.8" r="4" />
    <circle id="chip_132" className={dlBets} cx="454.9" cy="102" r="4" />
    <circle id="chip_100" className={dlBets} cx="473" cy="88.1" r="4" />
    <SectorChipsContainer>
      <circle id="chip_1000" cx="100" cy="66" r="4" className={dlBets} />
      <circle id="chip_1001" cx="230" cy="66" r="4" className={dlBets} />
      <circle id="chip_1002" cx="350" cy="66" r="4" className={dlBets} />
      <circle id="chip_1003" cx="450" cy="66" r="4" className={dlBets} />
      {sectorChips}
    </SectorChipsContainer>
  </g>
);

Chips.propTypes = {
  sectorChips: array,
};

export default Chips;
