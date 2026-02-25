import React, { useMemo } from 'react';
import { number, bool, node } from 'prop-types';
import { Wrapper } from './style';

const Collapsible = ({
  children,
  collapsed,
  duration = 0.5,
  from,
  to,
}) => {

  const style = useMemo(function () {
    return {
      transition: `height ${duration}s ease-in-out`,
      height: collapsed ? from : to
    };
  }, [collapsed, duration, from, to]);


  <Wrapper style={style}>
    {children}
  </Wrapper>
};

export default Collapsible;