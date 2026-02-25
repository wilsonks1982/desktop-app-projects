import { of, } from 'rxjs';
import { dropLast, } from 'ramda';

import { cardsSet } from '../../../slices/andarbahar/cardsSlice';
import { allCardsSelector, } from '../../../selectors/cards';

export default function handleCancelLastCard(socketMessage, state) {
  const { CardHand, } = socketMessage;

  const { cards, } = allCardsSelector(state)[CardHand];

  return of(
    cardsSet({ [CardHand]: { cards: dropLast(1, cards), }, })
  );
}
