import { of } from "rxjs";
import { tableUpdated } from "../../../slices/admin/tablesSlice";
import {TABLE_UPDATED} from "../../../../constants/socketMessages";

export default (socketMessage, state) => {
  const { MessageType, table} = socketMessage;

  switch(MessageType) {
    case TABLE_UPDATED:
      return of(
        tableUpdated(table),
      );
  }


};
