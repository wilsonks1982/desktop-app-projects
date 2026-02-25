import { defaultTo, isEmpty, pipe, reduce, } from 'ramda';
import { concat, of, } from 'rxjs';


import { notificationAdd } from '../../../slices/common/notificationSlice';
import { betApply, betReset } from '../../../slices/andarbahar/betsSlice';

import { commissionValueSelector, } from '../../../selectors/bets';
import { getTotalBet, } from '../../andarbahar/bets/utils';

import { RESULT_SEED, } from '../../andarbahar/bets/utils/validations';

const handleOperatorError = (socketMessage, state) => {
  const { BetsList, } = socketMessage;
  const commission = commissionValueSelector(state);

  // filter non approved bets and update bets store to reflect approved bets from GE
  const validBetsList = pipe(
    defaultTo([]),
    reduce(
      (acc, bet) => ({
        ...acc,
        ...(bet.status === 'APPROVED' ? { [bet.type]: { value: bet.betAmount, ...RESULT_SEED, }, } : {}),
      }),
      {}
    ),
  )(BetsList);

  return concat(of(
    ...(isEmpty(validBetsList)
      ? [ betReset(), ]
      : [
        betApply({
          current: validBetsList,
          totalBet: getTotalBet(validBetsList, commission),
        }),
      ]),
    notificationAdd({ message: 'messages.bet_too_late', })
  ));
};

export default handleOperatorError;
