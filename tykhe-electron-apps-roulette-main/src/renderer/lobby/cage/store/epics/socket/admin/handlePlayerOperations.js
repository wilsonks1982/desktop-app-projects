import { of } from "rxjs";
import { PLAYER_OFFLINE, PLAYER_ONLINE, PLAYER_LOCK, PLAYER_UNLOCK, PLAYER_LOCKED, PLAYER_UNLOCKED } from "../../../../constants/socketMessages";

import { operationsAdd } from "../../../slices/admin/operationsSlice";
import { playersPlayerUpdated } from "../../../slices/admin/playersSlice";

export default (socketMessage, state) => {
  const { MessageType, player, timestamp } = socketMessage;

  switch(MessageType) {
    case PLAYER_OFFLINE: 
    case PLAYER_ONLINE:
      return of(
        operationsAdd({timestamp, MessageType, ...player}),
        playersPlayerUpdated(player),
      );
      break;
    case PLAYER_LOCK: 
    case PLAYER_UNLOCK:
      break;
    case PLAYER_LOCKED: 
    case PLAYER_UNLOCKED:
      return of(
        operationsAdd({timestamp, MessageType, ...player}),
      );
  }


};
