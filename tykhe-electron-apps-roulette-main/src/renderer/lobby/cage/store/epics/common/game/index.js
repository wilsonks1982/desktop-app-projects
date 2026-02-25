import { map, pluck, tap, ignoreElements, first } from 'rxjs/operators';
import { ofType, combineEpics } from 'redux-observable';

import { chipsSelector } from '../../../selectors';
import { selectChipRequest, selectChipSet } from '../../../slices/common/gameSlice';
import { tableSet } from '../../../slices/common/tableSlice';


const chipSelection = action$ => action$.pipe(
  ofType(selectChipRequest), 
  pluck('payload'), 
  map(selectChipSet)
  );

const chipPreload = (action$, state$) => action$.pipe(
  ofType(tableSet), 
  first(), 
  tap(() => {
  const chips = chipsSelector(state$.value);
  chips.forEach(chip => {
    const img = new Image();
    img.src = chip.img;
  });
}), ignoreElements());

export default combineEpics(
  chipSelection, 
  chipPreload
  );