import { of } from "rxjs";

import transactionsActions from "../../../actions/transactions"
import { transactionsAdd } from "../../../slices/admin/moneyTransactionsSlice";

export default (socketMessage, state) => {  
  return of(
    transactionsAdd(socketMessage),
  );
};
