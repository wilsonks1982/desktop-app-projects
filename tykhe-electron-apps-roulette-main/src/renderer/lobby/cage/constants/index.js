export * from './currencySymbols'
export * from './countryCodes'
export * from './countryNames'
export * as MEDIA from './media'
export *  from './nameSpace'
export * from './device';
export * from './amount'
export * from './urls'
export * from './navigationMethods'
export * from './sizes';
export * from './strings'

export * from './colors'
export * from './breakpoints';

import * as COLORS from './colors';
import * as STATUS from './status';
import * as CARD_COMBINATIONS from './cardCombinations';

export { default as AB_COLORS } from './colors/andarbahar';
export * as BET_TYPES from './betTypes/andarbahar';

import * as BACCARAT_BET_TYPES from './betTypes/baccarat';
import * as ROULETTE_BET_TYPES from './betTypes/roulette';
// import * as BLACKJACK_BET_TYPES from './betTypes/blackjack';
import * as ANDAR_BAHAR_BET_TYPES from './betTypes/andarbahar';
import * as OTT_ANDAR_BAHAR_BET_TYPES from './betTypes/ottandarbahar';
import * as THREE_CARD_POKER_BET_TYPES from './betTypes/threecardpoker';
import * as CASINO_HOLDEM_BET_TYPES from './betTypes/casinoholdem';
import * as BET_ON_TEEN_PATTI_BET_TYPES from './betTypes/betonteenpatti';
import * as ONE_DAY_TEEN_PATTI_BET_TYPES from './betTypes/onedayteenpatti';
import * as LUCKY_7_BET_TYPES from './betTypes/lucky7';
import * as THIRTY_TWO_CARDS_BET_TYPES from './betTypes/32cards';
import * as SICBO_BET_TYPES from './betTypes/sicbo';
import * as RUSSIAN_POKER_BET_TYPES from './betTypes/russianpoker';

export {
    PAYOUTS,
    // SUPER_SIX_PAYOUTS,
    // DRAGON_BONUS_PAYOUTS,
    // KNOCKOUT_PAYOUTS,
    // DRAGON_TIGER_PAYOUTS,
    // NO_COMISSION_PAYOUTS,
    // CRICKET_WAR_PAYOUTS,
  } from './payouts';

export { 
  ROULETTE_BET_TYPES, 
  // BLACKJACK_BET_TYPES, 
  BACCARAT_BET_TYPES, 
  ANDAR_BAHAR_BET_TYPES, 
  OTT_ANDAR_BAHAR_BET_TYPES, 
  THREE_CARD_POKER_BET_TYPES, 
  CASINO_HOLDEM_BET_TYPES, 
  BET_ON_TEEN_PATTI_BET_TYPES, 
  ONE_DAY_TEEN_PATTI_BET_TYPES, 
  LUCKY_7_BET_TYPES, 
  THIRTY_TWO_CARDS_BET_TYPES, 
  RUSSIAN_POKER_BET_TYPES, 
  SICBO_BET_TYPES, 
  COLORS, 
  // STATUS, 
  CARD_COMBINATIONS 
};

export * from './socketMessages'  

export const WELCOME_DIALOG = 'WelcomeDialog';
export const NO_WELCOME_DIALOG = 'NO_WELCOME_DIALOG_ANDAR_BAHAR';
export const NO_WELCOME_DIALOG_UAB = 'NO_WELCOME_DIALOG_UAB';

export const FIRST_STEP = 'firstStep';
export const SECOND_STEP = 'secondStep';
export const THIRD_STEP = 'thirdStep';
export const FOURTH_STEP = 'fourthStep';
export const FIFTH_STEP = 'fifthStep';
export const END_STEP = 'endStep';

export const DESKTOP = 'desktop';
export const LANDSCAPE = 'landscape';
export const PORTRAIT = 'portrait';

export const RIGHT = 'right';
export const LEFT = 'left';