import { Howl, Howler } from "howler";
import { fromEvent } from "rxjs";
import {
  tap,
  ignoreElements,
  first,
  filter,
  map,
  pluck,
  skipUntil,
} from "rxjs/operators";
import { ofType, combineEpics } from "redux-observable";

import { GAME_RESULT } from "../../../../constants/socketMessages";

import {
  gameSoundsSelector,
  volumeSelector,
  isGameStartedSelector,
} from "../../../selectors";

import coinSound1 from "../../../../assets/sounds/coin.wav";
import cardSlide1 from "../../../../assets/sounds/cardSlide1.wav";
import winSound1 from "../../../../assets/sounds/game-win.mp3";


import { roundSet } from "../../../slices/common/roundSlice";
import { socketMessage } from "../../../slices/common/socketSlice";
import { cardsSet } from "../../../slices/andarbahar/cardsSlice";
import { betClear, betDouble, betRebet, betSet } from "../../../slices/andarbahar/betsSlice";

import { adminGameStart, adminTableInfoOn, adminTableInfoOff, adminDrawerBetDetailsOpen, adminDrawerBetDetailsClose } from "../../../slices/admin/adminSlice";


var coinSound = new Howl({
  src: [coinSound1],
});

var cardSound = new Howl({
  src: [cardSlide1],
});

var winSound = new Howl({
  src: [winSound1],
});

var updateHowlerSettings = function updateHowlerSettings(state) {
  const { volume, muted } = volumeSelector(state);
  const gameSounds = gameSoundsSelector(state);

  Howler.volume(100);
  Howler.mute(muted || !gameSounds);
};

var initEpic = function initEpic(action$, state$) {
  return action$.pipe(
    ofType(roundSet),
    first(),
    tap(function () {
      updateHowlerSettings(state$.value);
    }),
    ignoreElements()
  );
};

var betSoundsEpic = function soundsEpic(action$, state$) {
  return action$.pipe(
    ofType(
      betSet, 
      betClear, 
      betRebet, 
      betDouble,
      adminGameStart,
      adminTableInfoOn,
      adminTableInfoOff,
      adminDrawerBetDetailsOpen,
      adminDrawerBetDetailsClose,
    ),
    tap(function () {
      coinSound.play();
    }),
    ignoreElements()
  );
};

var cardSoundsEpic = function cardEpic(action$, state$) {
  return action$.pipe(
    ofType(cardsSet),
    tap(function () {
      cardSound.play();
    }),
    ignoreElements()
  );
};

var winSoundEpic = function winEpic(action$, state$) {
  return action$.pipe(
    ofType(socketMessage),
    pluck('payload'),
    filter(({ MessageType, }) => MessageType === GAME_RESULT),
    tap(function () {
      winSound.play();
    }),
    ignoreElements()
  );
};

export default combineEpics(
  initEpic,
  betSoundsEpic,
  cardSoundsEpic,
  winSoundEpic
);
