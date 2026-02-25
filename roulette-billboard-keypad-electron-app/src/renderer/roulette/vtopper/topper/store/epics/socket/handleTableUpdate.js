import { of, concat } from "rxjs";
import { last } from "ramda";
import { camelize } from "humps";

import { actions } from "../../../../tykhe/bootstrap";

const {
  tableActions: { table },
} = actions;

export default function handleTableUpdate(socketMessage, state) {
  const {
    tableData: { tableName, Min_Bet, Max_Bet },
  } = socketMessage;
  const { table: tableCopy } = state;

  console.log(`Min_Bet=${Min_Bet}`);
  console.log(`Max_Bet=${Max_Bet}`);
  console.log(`tableName=${tableName}`);

  return concat(
    of(
      table.update({
        ...tableCopy,
        title: tableName,
        Min_Bet: Min_Bet,
        Max_Bet: Max_Bet,
      })
    )
  );
}
