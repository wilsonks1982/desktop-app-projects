import { combineEpics, ofType } from "redux-observable";
import { of } from "rxjs";
import { pluck, mergeMap } from "rxjs/operators";

import { socketSend } from "../../../slices/common/socketSlice";
import { playersBalanceAdd, playersBalanceRemove, playersPlayerUpdate } from "../../../slices/admin/playersSlice";

function addMoneyEpic(action$, state$){
    return action$.pipe(
        ofType(playersBalanceAdd),
        pluck('payload'),
        mergeMap((balanceAddMessage) => {
            return of(
                socketSend(balanceAddMessage)
            )
        })
    )
}

function removeMoneyEpic(action$, state$) {
    return action$.pipe(
        ofType(playersBalanceRemove),
        pluck('payload'),
        mergeMap((balanceRemoveMessage) => {
            return of(
                socketSend(balanceRemoveMessage)
            )
        })
    )
}

function userCredentialsUpdateEpic(action$, state$) {
    return action$.pipe(
        ofType(playersPlayerUpdate),
        pluck('payload'),
        mergeMap((credentialsUpdateMessage) => {
            return of(
                socketSend(credentialsUpdateMessage)
            )
        })
    )
}

export default combineEpics(
    addMoneyEpic,
    removeMoneyEpic,
    userCredentialsUpdateEpic,
);