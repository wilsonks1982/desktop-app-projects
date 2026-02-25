/* eslint-disable react/prop-types */
import React, { Fragment, useEffect, } from 'react';

import NeighborBets from './NeighborBets';
import SectorBets from './SectorBets';
import Chips from './Chips';

const PortraitRacetrack = ({ onMount, onClick, sectorChips, highlights, ...highlightEvents }) => {
  useEffect(() => {
    onMount();
  }, [ onMount, ]);

  return (
    <Fragment>
      <NeighborBets highlights={highlights} onClick={onClick} {...highlightEvents} />
      <SectorBets highlights={highlights} onClick={onClick} {...highlightEvents} />
      <Chips sectorChips={sectorChips} />
    </Fragment>
  );
};

export default PortraitRacetrack;
