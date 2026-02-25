import { combineEpics, ofType } from "redux-observable";
import { of } from "rxjs";
import { pluck, mergeMap } from "rxjs/operators";
import { tap } from "ramda";

import { socketSend } from "../../../slices/common/socketSlice";
import { 
    adminGameCancel, 
    adminGameElect, 
    adminGameNew, 
    adminGameStart, 
    adminTableUpdate 
} from "../../../slices/admin/adminSlice";


function adminGameActionsEpic(action$, state$){
    return action$.pipe(
        ofType(
            adminGameCancel, 
            adminGameElect, 
            adminGameNew,
            adminGameStart
        ),
        pluck('payload'),
        mergeMap((adminGameMessage) => {
            return of(
                socketSend(adminGameMessage)
            )
        })
    )
}

function adminTableActionsEpic(action$, state$){
    return action$.pipe(
        ofType(adminTableUpdate ),
        pluck('payload'),
        mergeMap((adminTableMessage) => {
            return of(
                socketSend(adminTableMessage)
            )
        })
    )
}


export default combineEpics(
    adminTableActionsEpic,
    adminGameActionsEpic,
);