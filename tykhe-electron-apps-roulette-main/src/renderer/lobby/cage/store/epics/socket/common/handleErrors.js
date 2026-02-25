/* eslint-disable camelcase, eqeqeq */
import { of, concat } from 'rxjs';
import { is } from 'ramda';


import { 
    DISCONNECTED, 
    SERVER_DISCONNECTED_INACTIVITY, 
    DISCONNECTED_SESSION, 
    BLOCKED_PLAYER, 
    ERROR, 
    TABLE_CANCELLED, 
    TABLE_CLOSED, 
    CANCEL_ROUND, 
    FATAL_ERROR, 
    NO_SPIN, 
    OPERATOR_ERROR, 
    BET_NOT_PLACED
} from '../../../../constants/socketMessages';

import { 
  ERROR_SHOW, 
  DISCONNECT_SHOW 
} from '../../../constants/analytics';

import { 
    DISCONNECTED_SESSION_DIALOG, 
    DISCONNECTED_FOR_INACTIVITY_DIALOG, 
    TABLE_CLOSED_DIALOG, 
    DAILY_LIMIT_EXCEEDED_DIALOG, 
    LOW_REAL_BALANCE_DIALOG, 
    OPERATOR_ERROR_DIALOG 
} from '../../../constants/dialog';

import { 
    CODES, 
    PLAYER_BLOCKED, 
    FAILED_TO_CALL_GAME_ENGINE 
} from '../../../constants/error';


import { socketClose, socketError } from '../../../slices/common/socketSlice';
import { videoStop } from '../../../slices/common/videoSlice';
import { roundSet } from '../../../slices/common/roundSlice';
import { betReset } from '../../../slices/andarbahar/betsSlice';
import { dialogAdd } from '../../../slices/common/dialogSlice';
import { notificationAdd } from '../../../slices/common/notificationSlice';
import { errorSet } from '../../../slices/common/errorSlice';
import { analyticsPush } from '../../../slices/common/analyticsSlice';

import { getActions, getNoSpinAction } from '../utils';
import config from '../../../../config';


const handleSocketErrors = ({
  MessageType,
  MessageID,
  Code,
  ErrorCode,
  requiredAction,
  ...payload
}, state) => {
  if (MessageType === OPERATOR_ERROR && requiredAction != null) {
    return of(dialogAdd({ ...requiredAction,
      name: OPERATOR_ERROR_DIALOG
    }));
  }

  if (ErrorCode == 4 || ErrorCode == 5
  /* daily limit */
  ) {
    return of(dialogAdd({
      name: DAILY_LIMIT_EXCEEDED_DIALOG
    }), betReset());
  }

  if (ErrorCode == 11
  /* low real balance */
  ) {
    return of(dialogAdd({
      name: LOW_REAL_BALANCE_DIALOG
    }));
  }
  /* handle other relevant operator errors */


  const maybeOperatorCode = [1, 3, 6, 7, 8].find(code => ErrorCode == code);

  if (maybeOperatorCode) {
    return of(betReset(), notificationAdd({
      message: `notifications.operator_error_code_${maybeOperatorCode}`
    }));
  }

  switch (MessageType) {
    case FATAL_ERROR:
      {
        return of(socketError({
          error: FATAL_ERROR
        }), errorSet({
          code: CODES[FAILED_TO_CALL_GAME_ENGINE],
          message: 'FAILED_TO_CALL_GAME_ENGINE'
        }), socketClose());
      }

    case OPERATOR_ERROR:
      {
        if (is(Function)(config.handleOperatorError)) {
          return config.handleOperatorError(payload);
        }

        return of(betReset(), notificationAdd({
          message: 'messages.bet_too_late'
        }));
      }

    case BET_NOT_PLACED:
      {
        return of(betReset(), notificationAdd({
          message: 'messages.bet_not_placed'
        }));
      }

    case DISCONNECTED_SESSION:
      {
        return concat(of(socketError({
          error: DISCONNECTED_SESSION
        })), of(videoStop()), of(roundSet({
          roundStatus: DISCONNECTED
        })), of(dialogAdd({
          name: DISCONNECTED_SESSION_DIALOG
        })), of(analyticsPush({
          event: DISCONNECT_SHOW,
          event_name: DISCONNECTED_SESSION,
          error_code: ErrorCode || Code
        })), of(socketClose()));
      }

    case SERVER_DISCONNECTED_INACTIVITY:
      {
        return concat(of(socketError({
          error: SERVER_DISCONNECTED_INACTIVITY
        })), of(videoStop()), of(roundSet({
          roundStatus: DISCONNECTED
        })), of(dialogAdd({
          name: DISCONNECTED_FOR_INACTIVITY_DIALOG
        })), of(analyticsPush({
          event: DISCONNECT_SHOW,
          event_name: SERVER_DISCONNECTED_INACTIVITY,
          error_code: ErrorCode || Code
        })), of(socketClose()));
      }

    case BLOCKED_PLAYER:
      {
        return of( // newline hack
        socketError({
          error: BLOCKED_PLAYER
        }), errorSet({
          code: CODES[PLAYER_BLOCKED],
          message: 'PLAYER_BLOCKED'
        }), socketClose());
      }

    case TABLE_CANCELLED:
      {
        return concat(of(socketError({
          error: TABLE_CANCELLED
        })), of(videoStop()), of(betReset()), of(roundSet({
          roundStatus: TABLE_CLOSED
        })), of(dialogAdd({
          name: TABLE_CLOSED_DIALOG
        })), of(analyticsPush({
          event: ERROR_SHOW,
          error_name: MessageType || TABLE_CANCELLED,
          error_id: Code || ErrorCode || MessageID
        })), of(socketClose()));
      }

    case CANCEL_ROUND:
      {
        return concat(of(socketError({
          error: CANCEL_ROUND
        })), // of(notificationAdd({ message: 'messages.round_cancelled_message', })), // replaced with a dialog message (erd-2754)
        of(betReset()), of(analyticsPush({
          event: ERROR_SHOW,
          error_name: MessageType || CANCEL_ROUND,
          error_id: Code || ErrorCode || MessageID
        })));
      }

    case NO_SPIN:
      {
        return concat(of(socketError({
          error: NO_SPIN
        })), of(getNoSpinAction(payload)), of(analyticsPush({
          event: ERROR_SHOW,
          error_name: MessageType || payload.NoSpinReason,
          error_id: Code || ErrorCode || MessageID
        })));
      }

    case ERROR:
      {
        const _errorAction = getActions(+Code || +ErrorCode, state);

        if (is(Function)(config.handleError)) {
          return concat(config.handleError(payload), of(_errorAction));
        }

        return concat( // newline hack
        of(betReset()), of(socketError({
          error: ERROR
        })), of(_errorAction));
      }

    default:
      {
        return null;
      }
  }
};

export default handleSocketErrors;