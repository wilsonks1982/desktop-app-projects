import React from 'react';
import { cx, } from '@emotion/css';
import { object, string, } from 'prop-types';
import { connect, } from 'react-redux';
import { applySpec, } from 'ramda';
import { Bowser, } from '../../../../../tykhe/primitives';
import { Maybe, } from 'flowr';

import { AmountProvider, useIntl, } from '../../../../../tykhe/bootstrap';
import { currentLimitsSelector, tableNameSelector, } from '../../../../store/selectors';

import { LimitsAndPayouts, } from '../../../../components';
import {
  Container, PayoutsWrapper, TableName, Edges, mobileClassName,
} from './style';

const Payouts = ({ limits, tableName, }) => {
  const { Min_Bet: minBet, Max_Bet: maxBet, } = limits;
  const { min, max, } = useIntl({ keys: { min: 'general.min', max: 'general.max', }, });
  return (
    <Bowser>
      {({ isHandheld, }) => (
        <Container className={cx({ [mobileClassName]: isHandheld, })}>
          <Maybe when={isHandheld}>
            <TableName>
              {tableName}
            </TableName>
          </Maybe>
          <PayoutsWrapper>
            <LimitsAndPayouts limits={limits} />
          </PayoutsWrapper>
          <Maybe when={isHandheld}>
            <AmountProvider
              key="amount"
              values={{
                minLimit: { value: minBet, type: 'limit', },
                maxLimit: { value: maxBet, type: 'limit', },
              }}
            >
              {({ minLimit, maxLimit, }) => (
                <Edges>
                  <span>
                    {`${min} ${minLimit}`}
                  </span>
                  <span>
                    {`${max} ${maxLimit}`}
                  </span>
                </Edges>
              )}
            </AmountProvider>
          </Maybe>
        </Container>
      )}
    </Bowser>
  );
};

Payouts.propTypes = {
  limits: object.isRequired,
  tableName: string,
};

const mapStateToProps = applySpec({
  tableName: tableNameSelector,
  limits: currentLimitsSelector,
});

export default connect(mapStateToProps)(Payouts);
