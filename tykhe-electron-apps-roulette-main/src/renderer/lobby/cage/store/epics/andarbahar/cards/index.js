import { pluck, filter, mergeMap, } from 'rxjs/operators';
import { of, } from 'rxjs';
import { ofType, } from 'redux-observable';

import { SHUFFLE, } from '../../../../constants/socketMessages';

import { roundSet } from '../../../slices/common/roundSlice';
import { cardsReset } from '../../../slices/andarbahar/cardsSlice';


const cardsResetEpic = (action$) => action$.pipe(
  ofType(roundSet),
  pluck('payload'),
  filter(({ roundStatus, }) => roundStatus === SHUFFLE),
  mergeMap(() => of(cardsReset()))
);

export default cardsResetEpic;
