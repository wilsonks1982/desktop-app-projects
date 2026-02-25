import { concat, of, } from 'rxjs';
import { last, propOr, } from 'ramda';

import { actions as bootstrapActions, } from '../../../../tykhe/bootstrap';
import { CURRENT_BALANCE, PLACE_YOUR_BETS, SHUFFLE, } from '../../../../tykhe/constants/es';

const {
  roundActions: { roundSet, },
  userActions : { user, }
} = bootstrapActions;


export default function handleRoundStatus(socketMessage, state) {
    const { MessageType, gameStep, balance } = socketMessage;
    const canPlaceBets = [ PLACE_YOUR_BETS, ].includes(MessageType);

    if(MessageType == CURRENT_BALANCE) {
        return concat(
            // of(
            // round.set({
            //     roundStatus: MessageType,
            //     canPlaceBets,
            //     ...(canPlaceBets ? { winnerList: [], } : {}),
            // }),
            // ),
            of(user.set({
                        startBalance: balance,
                        ...state.user,
                        balance: balance,                        
                    }
                )
            )
        );
    } else {
    return of(
      roundSet({
        roundStatus: MessageType,
        canPlaceBets,
        ...(canPlaceBets ? { winnerList: [], } : {}),
      }),
    );
    }
  }
  