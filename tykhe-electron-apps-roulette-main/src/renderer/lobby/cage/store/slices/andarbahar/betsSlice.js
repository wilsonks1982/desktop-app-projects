import { createSlice } from "@reduxjs/toolkit";
import { isEmpty, omit, } from 'ramda';
import { ANDAR_SECOND, BAHAR_SECOND } from "../../../constants/betTypes/ottandarbahar";
import { getTotalBet } from "../../epics/andarbahar/bets/utils";
import { secondMainBetsSelector, totalFirstMainBetsSelector, } from '../../selectors/bets';

export const INITIAL_STATE = {
  current: {},
  totalBet: 0,
};

INITIAL_STATE.history = [{ ...INITIAL_STATE, },];

const betsSlice = createSlice({
  name: 'bet',
  initialState: INITIAL_STATE,
  reducers: {
    betRequest(state, action){},
    betSuccess(state, action){},
    betFailure(state, action){},
    betAdd(state, action){},
    betRebet(state, action){},
    betDouble(state, action){},
    betCall(state, action){},
    betFold(state, action){},
    betRemove(state, action){},
    

    betSet({ history, ...state }, { payload: { type, value, commission, ...rest }, }) {
      const current = {
        ...state.current,
        [type]: { value: ((state.current[type] || {}).value || 0) + value, ...rest, },
      };
      const t = getTotalBet(current, commission);

      return {
        ...state,
        current,
        history: [...history, { ...state, current, totalBet: t, },],
      };
    },
    betReset(state, action) {
      return {
        ...state,
        ...INITIAL_STATE,
      }
    },
    betClear(state, { payload = {}, }) {
      const hasSecondBets = !isEmpty(secondMainBetsSelector({ bets: state, }));

      const historyItem = hasSecondBets ? {
        totalBet: totalFirstMainBetsSelector({ bets: state, }),
        current: omit([ANDAR_SECOND, BAHAR_SECOND,])(state?.current || {}),
      } : INITIAL_STATE;

      return {
        ...state,
        ...INITIAL_STATE,
        ...payload,
        history: [...state.history, historyItem,],
      };
    },
    betCache(state, { payload, }) {
      return {
        ...state,
        last: payload,
      }
    },
    betApply(state, { payload, }) {
      return {
        ...state,
        ...payload,
        history: [...state.history, payload,],
      }
    },
    betHistoryReset(state, action) {
      return {
        ...state,
        history: [{ ...INITIAL_STATE, },],
      }
    },
    betHistoryApply(state, action) {
      return {
        ...state,
        ...payload,
      }
    },
    betHistoryPop(state, action){},
    betTotalBetSet(state, { payload: { value, }, }) {
      return {
        ...state,
        totalBet: value,
      }
    }

  }
})

export const {
  betRequest,
  betSuccess,
  betFailure,
  betAdd,
  betRebet,
  betDouble,
  betCall,
  betFold,
  betRemove,

  betSet,
  betReset,
  betClear,
  betCache,
  betApply,
  betHistoryReset,
  betHistoryApply,
  betHistoryPop,
  betTotalBetSet
 } = betsSlice.actions
export default betsSlice.reducer