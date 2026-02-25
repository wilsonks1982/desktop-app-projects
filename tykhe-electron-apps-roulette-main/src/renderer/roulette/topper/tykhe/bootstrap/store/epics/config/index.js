import { concat, of, from } from "rxjs";
import { switchMap, flatMap, mergeMap, catchError, tap } from "rxjs/operators";
import { ofType, combineEpics } from "redux-observable";
import { map } from 'ramda';

import {
  fetchInitialData,
  fetchPayouts,
  pluckErrorCode,
  pluckAuthParams,
  pluckDefinitions,
  pluckPreloader,
  pluckLocale,
  pluckGame,
  pluckGameTypes,
  pluckLanguage,
  pluckSkin,
} from "./utils";

import { CODES } from "../../constants/error";

import { authRequest, authSuccess, configFailure, configRequest, configSet, configSuccess, configUpdate } from "../../slices/configSlice";
import { localeSet } from "../../slices/localeSlice";
import { gameSet } from "../../slices/gameSlice";
import { pingRequest } from "../../slices/pingSlice";
import { notificationAdd } from "../../slices/notificationSlice";
import { formatPayout } from "../../../util/formatPayout";

import { gameSelector, authSelector, formatSelector } from "../../selectors";

const configEpic = (action$, state$) =>action$.pipe(
    ofType(configRequest),
    switchMap(function () {
      return from(fetchInitialData());
    }),
    mergeMap((data) => {
      if (data.error) {
        return of(
          configFailure({
            code: CODES[data.error],
            ...data,
          })
        );
      }

      const errorCode = pluckErrorCode(data);
      const error = { code: errorCode };


      // setTheme(skin);
      return concat(
        of(
          configSet({
            authParams: pluckAuthParams(data),
            definitions: pluckDefinitions(data),
            skin: pluckSkin(data),
            preloader: pluckPreloader(data),
            gameTypes: pluckGameTypes(data),
            errorCode: pluckErrorCode(data),
            general: {
              language: pluckLanguage(data),
            },
          }),
          localeSet(pluckLocale(data)),
          gameSet(pluckGame(data))
        ),
        error.code
          ? of(configFailure(error))
          : of(configSuccess(), authRequest(), pingRequest())
      );
    }),
    catchError(function () {
      return of(
        configFailure({
          code: 1,
          title: "errors.game_load_failure_title",
          description: "errors.game_load_failure_desc",
          actionLabel: "general.go_back",
        })
      );
    })
  );

 //fetch payouts for AB classic 
export const payoutsEpic = (action$, state$) => 
  action$.pipe(
    ofType(authSuccess),
    switchMap(() => {
      const { identifier} = authSelector(state$.value);
      const {gameId } = gameSelector(state$.value);
      return from(fetchPayouts({params: `game_id=${gameId}&identifier=${identifier}`}));
    }),
    flatMap(({result: {payouts}}) => {
        const {payoutFormat} = formatSelector(state$.value);
        const payoutsFormatted = map(payout => {
          return formatPayout(Number(payout), payoutFormat)
        }, payouts);
        return of(configUpdate({payouts: payoutsFormatted}));
    }), 
    catchError(({
        error_code: errorCode,
        error_message: errorMessage
      }) => of(
            notificationAdd({message: 'messages.get_payouts_failed'}), 
            configUpdate({payouts: {errorCode, errorMessage}})
          )
    ))
;

export default configEpic;
