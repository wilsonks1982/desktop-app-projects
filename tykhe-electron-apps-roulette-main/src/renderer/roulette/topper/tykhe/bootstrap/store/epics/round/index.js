import {
  filter,
  first,
  tap,
  ignoreElements,
  pluck,
  mergeMap,
  distinctUntilChanged,
  map,
} from "rxjs/operators";
import { of } from "rxjs";
import { equals, is } from "ramda";
import { ofType, combineEpics } from "redux-observable";
import {
  NO_MORE_BETS,
  GAME_RESULT,
  PLACE_YOUR_BETS,
} from "../../../../constants/es/gameSocketMessages";

import { noWinBelowBetSelector } from "../../selectors";
import { roundSet } from "../../slices/roundSlice";
import { soundPlay } from "../../slices/soundSlice";

// import config from "../../../config";
// import { resultMessageImport } from "../../../imports";

// const preloadResultMessage = (action$) =>
//   action$.pipe(
//     ofType(roundSet),
//     filter(({ payload }) => payload.roundStatus === NO_MORE_BETS),
//     first(),
//     tap(() => {
//       is(Function)(config.components.ResultMessage)
//         ? config.components.ResultMessage()
//         : resultMessageImport();
//       is(Function)(config.components.ResultDisplay) &&
//         config.components.ResultDisplay();
//     }),
//     ignoreElements()
//   );

const checkShouldCelebrate = (action$, state) =>
  action$.pipe(
    ofType(roundSet),
    pluck("payload"),
    distinctUntilChanged(),
    filter(
      ({ roundStatus }) =>
        equals(roundStatus, GAME_RESULT) && noWinBelowBetSelector(state.value)
    ),
    mergeMap(() =>
      of(
        roundSet({
          shouldCelebrate: true,
        }),
        soundPlay({
          spriteName: "base_sprite",
          soundName: "win",
        })
      )
    )
  );

export const resetShouldCelebrate = (action$) =>
  action$.pipe(
    ofType(roundSet),
    pluck("payload"),
    filter(({ roundStatus }) => equals(roundStatus, PLACE_YOUR_BETS)),
    map(() =>
      roundSet({
        shouldCelebrate: false,
      })
    )
  );
export default combineEpics(
  // preloadResultMessage,
  checkShouldCelebrate,
  resetShouldCelebrate
);
