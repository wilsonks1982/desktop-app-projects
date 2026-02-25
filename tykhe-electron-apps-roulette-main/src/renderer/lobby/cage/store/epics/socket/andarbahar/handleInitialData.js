import { of, } from 'rxjs';


import { logsSet } from '../../../slices/admin/logsSlice';
import { playersSet } from '../../../slices/admin/playersSlice';
import { transactionsSet } from '../../../slices/admin/moneyTransactionsSlice';
import { gameTransactionsSet } from '../../../slices/admin/gameTransactionsSlice';
import { roundRecordsSet } from '../../../slices/admin/roundTransactionsSlice';
import { operationsSet } from '../../../slices/admin/operationsSlice';

import { socketSuccess } from '../../../slices/common/socketSlice';
import { tableSet } from '../../../slices/admin/tablesSlice';


export default function handleInitialData(socketMessage) {
const {
    tables,
    logs, 
    players, 
    moneyTransactions,
    gameTransactions,
    roundTransactions,
    operations,
  } = socketMessage;


  const actions = [
    socketSuccess(socketMessage),
    tableSet(tables),
    logsSet(logs),
    playersSet(players),
    transactionsSet(moneyTransactions),
    gameTransactionsSet(gameTransactions),
    roundRecordsSet(roundTransactions),
    operationsSet(operations),
  ];

  return of(...actions);
}
