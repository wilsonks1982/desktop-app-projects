import { of, concat, } from 'rxjs';
import { cardsSet } from '../../../slices/andarbahar/cardsSlice';

import { allCardsSelector, } from '../../../selectors/cards';

export default function handleCardMessage(socketMessage, state) {
  const { CardHand, CardName, CardValue, } = socketMessage;

  const { cards, } = allCardsSelector(state)[CardHand];

  return concat(
    of(
      cardsSet({
        [CardHand]: {
          cards: [
            ...cards,
            {
              CardName,
              CardValue,
            },
          ],
        },
      })
    )
  );
}
