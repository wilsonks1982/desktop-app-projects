/* eslint-disable no-unused-vars */
import { concat, of, from, empty, interval } from "rxjs";
import {
  switchMap,
  flatMap,
  catchError,
  tap,
  map,
  ignoreElements,
  filter,
  delay,
  delayWhen,
  first,
  pluck,
} from "rxjs/operators";
import { compose } from "ramda";
import { ofType, combineEpics } from "redux-observable";
import { fetchCDNList, isNoMoreBets, camelize } from "./utils";
import {
  gameIdSelector,
} from "../../../selectors";
import authActions from "../../../actions/pfm/auth";
import socketActions from "../../../actions/pfm/socket";
import videoActions from "../../../actions/pfm/video";

import { authSuccess } from "../../../slices/common/configSlice";
import { videoFailure, videoSet, videoSuccess } from "../../../slices/common/videoSlice";
import { socketRequest } from "../../../slices/common/socketSlice";


const { auth } = authActions;
const { socket } = socketActions;
const { video } = videoActions;


export const GAME_IDS_WITH_FULLWIDTH_VIDEO = ["27", 27, "29", 29, "35", 35];
const isFullWidth = compose(
  Array.prototype.includes.bind(GAME_IDS_WITH_FULLWIDTH_VIDEO),
  gameIdSelector
);

const videoEpic = (action$, state$) =>
  action$.pipe(
    ofType(authSuccess),
    switchMap(() =>
      from(fetchCDNList(state$.value)).pipe(
        flatMap((data) =>
          of(
            videoSet({
              cdnList: camelize(data),
              fullWidth: isFullWidth(state$.value),
            }),
            videoSuccess(),
            socketRequest()
          )
        )
      )
    ),
    catchError(() => of(videoFailure()))
  );



export default combineEpics(
  videoEpic,
);
