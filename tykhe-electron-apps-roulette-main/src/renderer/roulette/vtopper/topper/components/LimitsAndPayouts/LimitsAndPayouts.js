/* eslint-disable no-shadow */

import React from 'react';
import { connect, } from 'react-redux';
import { object, string, bool, } from 'prop-types';
import { applySpec, } from 'ramda';

import { formatAmount, } from '../../../tykhe/utils';
import { AMOUNT_TYPES, } from '../../../tykhe/constants/es';
import { Table, } from '../../../tykhe/primitives';
import { useIntl, } from '../../../tykhe/bootstrap';

import { currencySelector, formatSelector, isAmericanRouletteSelector, } from '../../store/selectors';
import { BET_TYPES, } from '../../constants';
import { getBetData, } from '../../util/index';
import { Container, } from './style';

const getDisplayedBets = (american) => [
  BET_TYPES.SINGLE,
  BET_TYPES.SPLIT,
  BET_TYPES.STREET,
  BET_TYPES.CORNER,
  ...(american ? [ BET_TYPES.BASKET_BET, ] : []),
  BET_TYPES.SIX_LINE,
  BET_TYPES.COLUMN,
  BET_TYPES.DOZEN,
  BET_TYPES.RED_BLACK,
  BET_TYPES.EVEN_ODD,
  BET_TYPES.HIGH_LOW,
];

const LimitsAndPayouts = ({ limits, format, currency, american, }) => {
  const displayedBets = getDisplayedBets(american);
  const displayedBetsPayouts = displayedBets.map((name) => getBetData(name, limits));

  const localeKeys = displayedBetsPayouts.reduce(
    (acc, { name, locale, }) => ({
      ...acc,
      [name]: locale,
    }),
    {}
  );
  const { min, max, bet, payout, ...restLocale } = useIntl({
    keys: {
      min: 'general.min',
      max: 'general.max',
      bet: 'general.bet',
      payout: 'general.payout',
      ...localeKeys,
    },
  });

  const rows = [ [ bet, min, max, payout, ], ].concat(
    displayedBetsPayouts.map(({ name, min, max, payout: betPayout, }) => [
      restLocale[name],
      formatAmount(min, AMOUNT_TYPES.LIMIT, format, currency, false, false),
      formatAmount(max, AMOUNT_TYPES.LIMIT, format, currency, false, false),
      `${betPayout}:1`,
    ])
  );

  return (
    <Container>
      <Table
        {...{
          rows,
          cellSpacing: 0,
          style: { background: 'none', fontSize: 14, width: '100%', },
        }}
      />
    </Container>
  );
};

const mapStateToProps = applySpec({
  format: formatSelector,
  currency: currencySelector,
  american: isAmericanRouletteSelector,
});

LimitsAndPayouts.propTypes = {
  limits: object,
  format: object,
  currency: string,
  american: bool,
};

export default connect(mapStateToProps)(LimitsAndPayouts);
