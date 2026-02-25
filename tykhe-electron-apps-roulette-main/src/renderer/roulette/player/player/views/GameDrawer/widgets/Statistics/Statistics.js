import React, { useState, } from 'react';
import { cx, } from '@emotion/css';

import { Icon, } from '../../../../../tykhe/primitives';

import moreIcon from '../../../../assets/icons/more.svg';
import closeIcon from '../../../../assets/icons/close.svg';

import {
  StatsTable, StatsWheel, LastSpins, PreviousSpinsStack,
} from '../../../../components';
import {
  Container,
  StatsContainer,
  statsTable,
  RoundsContainer,
  toggleRoundsIconClassName,
  LastSpinsContainer,
  lastSpinsExpandedClassName,
} from './style';

const Statistics = () => {
  const [ showLastSpins, setShowLastSpins, ] = useState(false);

  return (
    <Container data-name="statistics-container">
      <RoundsContainer data-name="rounds-container">
        <PreviousSpinsStack count={10} highlightCellSize={24} cellSize={20} />
        <Icon
          svg={showLastSpins ? closeIcon : moreIcon}
          size={18}
          onClick={() => setShowLastSpins(!showLastSpins)}
          disabled={true}
          className={toggleRoundsIconClassName}
        />
      </RoundsContainer>
      <LastSpinsContainer className={cx({ [lastSpinsExpandedClassName]: showLastSpins, })}>
        <LastSpins />
      </LastSpinsContainer>
      <StatsContainer data-name="stats-container">
        <StatsWheel idle={true} />
        <StatsTable className={statsTable} />
      </StatsContainer>
    </Container>
  );
};

export default Statistics;
