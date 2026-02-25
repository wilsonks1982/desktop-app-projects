import { concat, of, } from 'rxjs';
import { last, propOr, } from 'ramda';

import { GAME_RESULT, } from '../../../../constants/socketMessages';

import { historySelector, isOTTABSelector, } from '../../../selectors/game';

import { gameSet } from '../../../slices/common/gameSlice';
import { roundSet } from '../../../slices/common/roundSlice';

import { getStats, } from '../../andarbahar/game/utils';

export default function handleGameResult(socketMessage, state) {
    const {
        roundId,
        timeStamp,
        WinAmount,
        GameResults,
        LastWinners,
        Statistics,
    } = socketMessage;
    const isOTTAB = isOTTABSelector(state);

    return concat(
        of(
            gameSet({
                history: [...historySelector(state), GameResults,],
                stats: {
                    joker: getStats(propOr({}, 'JokerStatistics', Statistics), true),
                    ab: getStats(propOr({}, 'winPercentages', Statistics)),
                },
                gameResults: GameResults,
                lastWin: WinAmount,
            })
        ),
        of(
            roundSet({
                roundStatus: GAME_RESULT,
                roundId,
                winAmount: WinAmount,
                gameResults: GameResults,
                timestamp: timeStamp,
                winnerList: LastWinners,
                winningNumber: last(GameResults),
                ...(isOTTAB ? { gameStep: null, } : {}),
            })
        ),
    );
}
