import { createSlice } from "@reduxjs/toolkit";
import { ANDAR_HAND, BAHAR_HAND, JOKER_HAND } from "../../../constants";

export const INITIAL_STATE = {
    [ANDAR_HAND]: { cards: [], },
    [BAHAR_HAND]: { cards: [], },
    [JOKER_HAND]: { cards: [], },
  };

const cardsSlice = createSlice({
    name: 'cards',
    initialState: INITIAL_STATE,
    reducers: {
        cardsSet(state, {payload}){return { ...state, ...payload, }},
        cardsReset(state, {payload}){return INITIAL_STATE},
        cardsClear(state, {payload}){
            return { 
                ...state,
                [ANDAR_HAND]: { cards: [], },
                [BAHAR_HAND]: { cards: [], },
              }
        },
    }
})

export const { 
    cardsSet,
    cardsReset,
    cardsClear,
} = cardsSlice.actions
export default cardsSlice.reducer