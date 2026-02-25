import { of } from "rxjs";

import historyActions from "../../actions/history"

export default (socketMessage, state) => {
  return of(
    historyActions.history.add(socketMessage),
  );
};
