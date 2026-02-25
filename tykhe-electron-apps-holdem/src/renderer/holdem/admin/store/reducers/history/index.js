import { handleActions } from "redux-actions";
import historyActions from "../../actions/history";

export default handleActions(
  {
    //action is an object with 2 fields type & payload
    [historyActions.history.set]: (state, { type, payload, }) => payload,
    [historyActions.history.add]: (state, { type, payload, }) => ([payload, ...state, ]),
  },
  []
);