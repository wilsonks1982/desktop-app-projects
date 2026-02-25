import { of } from "rxjs";
import { PLAYER_CREATED, PLAYER_UPDATED } from "../../../../constants/socketMessages";

import playerActions from "../../../actions/players"
import { playersPlayerAdded, playersPlayerUpdated } from "../../../slices/admin/playersSlice";

export default (socketMessage, state) => {
  const { MessageType, player, timeline } = socketMessage;

  if(MessageType === PLAYER_UPDATED) {
    return of(
      playersPlayerUpdated(player),
    );
  } else {
    return of(
      playersPlayerAdded(player),
    ); 
  }

};
