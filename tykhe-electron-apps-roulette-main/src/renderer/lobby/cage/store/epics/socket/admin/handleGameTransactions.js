import { of } from "rxjs";

import transactionsActions from "../../../actions/transactions"
import { gameTransactionsAdd } from "../../../slices/admin/gameTransactionsSlice";
import { transactionsAdd } from "../../../slices/admin/moneyTransactionsSlice";

export default (socketMessage, state) => {
  return of(
    gameTransactionsAdd(socketMessage),
  );
};
