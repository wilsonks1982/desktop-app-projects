import React, { lazy, memo, Suspense, useMemo } from 'react';
import { values } from 'ramda';
import { number, oneOfType, oneOf, string } from 'prop-types';
import { CARD_TYPES, CARD_SIZES } from './constants';

/**
 * @param {string} name Value and color concatenated (ex: 2c, 7d)
 * @param {string} [type="regular"] Can be one of the two: "regular" or "small"
 */

function importCard({ name, type = CARD_TYPES.REGULAR }) {

  if (!name) return Promise.resolve({ default: () => null });

  switch (type) {
    case CARD_TYPES.REGULAR:
      return import(`./cards/${name.toLowerCase()}.js`);

    case CARD_TYPES.SMALL:
      return import(`./smallCards/${name.toLowerCase()}.js`);

    default:
      return Promise.resolve({ default: () => null });
  }
}
/**
 * Imports all cards of the provided type
 * @param {string} [type="regular"] Can be one of the two: "regular" or "small"
 */


function importAll() {
  var type = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : CARD_TYPES.REGULAR;

  switch (type) {
    case CARD_TYPES.REGULAR:
      return import('./cards');

    case CARD_TYPES.SMALL:
      return import('./smallCards');

    default:
      return Promise.resolve({
        default: function _default() {
          return null;
        }
      });
  }
}

var getCard = function getCard({ name, type }) {
  return lazy(function () {
    return importCard({
      name: name,
      type: type
    });
  });
};

const Card = memo(function ({ 
  name = '', 
  value = 0, 
  dataE2e = 'card', 
  type = CARD_TYPES.REGULAR,
  width,
  height,
  ...props 
}) {
  const BaseCard = getCard({ name: name, type: type });
  const viewBox = useMemo(function () {
    const { WIDTH, HEIGHT } = CARD_SIZES[type]
    return `0 0 ${WIDTH} ${HEIGHT}`;
  }, [type]);


  return (
    <svg
      viewBox={viewBox}
      data-e2e={dataE2e}
      data-name={name}
      data-value={value}
      data-type={type}
      width={width}
      height={height}
    >
      <Suspense fallback={null}>
        <BaseCard />
      </Suspense>
    </svg>
  )

});

Card.preload = importCard;
Card.preloadAll = importAll;
Card.WIDTH = CARD_SIZES[CARD_TYPES.REGULAR].WIDTH;
Card.HEIGHT = CARD_SIZES[CARD_TYPES.REGULAR].HEIGHT;
Card.WIDTH_SMALL = CARD_SIZES[CARD_TYPES.SMALL].WIDTH;
Card.HEIGHT_SMALL = CARD_SIZES[CARD_TYPES.SMALL].HEIGHT;
Card.CARD_SIZES = CARD_SIZES;
Card.CARD_TYPES = CARD_TYPES;
export default Card;