import { concat, of, from } from "rxjs";
import { switchMap, mergeMap, catchError } from "rxjs/operators";
import { ofType } from "redux-observable";

import {
  fetchInitialData,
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

import { CODES } from "../../../constants/error";

import { authRequest, configFailure, configRequest, configSet, configSuccess } from "../../../slices/common/configSlice";
import { localeSet } from "../../../slices/common/localeSlice";
import { gameSet } from "../../../slices/common/gameSlice";
import { pingRequest } from "../../../slices/common/pingSlice";


const configEpic = (action$, state$) =>
  action$.pipe(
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

export default configEpic;
