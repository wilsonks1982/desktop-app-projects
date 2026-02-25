import {Howl, Howler} from "howler"
import { combineEpics, ofType } from "redux-observable"
import { delay, ignoreElements, tap } from "rxjs/operators"
import soundActions from "../../actions/sound"

import coinSound from "../../../assets/sounds/coin.wav"
import cardSlide from "../../../assets/sounds/cardSlide.wav"
import crowdCheer from "../../../assets/sounds/crowd-cheer.mp3"
import fanfareTrumpet from "../../../assets/sounds/success-fanfare-trumpets.mp3"
import buttonClick from "../../../assets/sounds/click-button-1.mp3"

const coinHowlSound = new Howl({src: [coinSound]})
const cardSlideHowlSound = new Howl({src: [cardSlide]})
const winHowlSound = new Howl({src: [fanfareTrumpet]})
const buttonClickSound = new Howl({src: [buttonClick]})
const crowdCheerSound = new Howl({src: [crowdCheer]})

Howler.volume(50);

const buttonClickSoundEpic = (action$, state$) => {
    return action$.pipe(
        ofType(soundActions.play.button),
        tap(() => buttonClickSound.play()),
        ignoreElements()
    )
}

const betSoundEpic = (action$, state$) => {
    return action$.pipe(
        ofType(soundActions.play.bet),
        tap(() => coinHowlSound.play()),
        ignoreElements()
    )
}

const cardSoundEpic = (actions$, state$) => {
    return actions$.pipe(
        ofType(soundActions.play.card),
        tap(() => cardSlideHowlSound.play()),
        ignoreElements()
    )
}

const winSoundEpic = (actions$, state$) => {
    return actions$.pipe(
        ofType(soundActions.play.win),
        tap(() => winHowlSound.play()),
        ignoreElements()
    )
}

const cheerSoundEpic = (actions$, state$) => {
    return actions$.pipe(
        ofType(soundActions.play.win),
        delay(3000),
        tap(() => {crowdCheerSound.play()}),
        ignoreElements()
    )
}

export default combineEpics(
    buttonClickSoundEpic,
    betSoundEpic,
    cardSoundEpic,
    winSoundEpic,
    cheerSoundEpic,
)

