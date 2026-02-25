import React, { Fragment, useEffect, } from 'react';

import { object, func, array, } from 'prop-types';
import NeighborBets from './NeighborBets';
import SectorBets from './SectorBets';
import Chips from './Chips';

const LandscapeRacetrack = ({ onMount = () => {}, highlights, onClick, sectorChips, ...highlightEvents }) => {
  useEffect(() => {
    onMount();
  }, [ onMount, ]);

  return (
    <Fragment>
      <NeighborBets {...{ highlights, onClick, }} {...highlightEvents} />
      <SectorBets {...{ highlights, onClick, }} {...highlightEvents} />
      <Chips {...{ sectorChips, }} />
    </Fragment>
  );
};

LandscapeRacetrack.propTypes = {
  onMount: func,
  highlights: object,
  onClick: func,
  sectorChips: array,
};

export default LandscapeRacetrack;
