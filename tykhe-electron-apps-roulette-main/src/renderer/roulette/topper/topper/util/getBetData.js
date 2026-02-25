import { BET_TYPES, PAYOUTS, } from '../constants';

export default (name, limits, payouts = PAYOUTS) => {
  switch (name) {
  case BET_TYPES.SINGLE:
    return {
      name,
      locale: 'roulette_ui.limit_straight_up',
      min: limits.Min_StraightUpBet,
      max: limits.Max_StraightUpBet,
      payout: payouts.StraightUpBet,
    };
  case BET_TYPES.SPLIT:
    return {
      name,
      locale: 'roulette_ui.limit_split',
      min: limits.Min_SplitBet,
      max: limits.Max_SplitBet,
      payout: payouts.SplitBet,
    };
  case BET_TYPES.STREET:
    return {
      name,
      locale: 'roulette_ui.limit_street',
      min: limits.Min_StreetBet,
      max: limits.Max_StreetBet,
      payout: payouts.StreetBet,
    };
  case BET_TYPES.CORNER:
    return {
      name,
      locale: 'roulette_ui.limit_corner',
      min: limits.Min_CornerBet,
      max: limits.Max_CornerBet,
      payout: payouts.CornerBet,
    };
  case BET_TYPES.BASKET_BET:
    return {
      name,
      locale: 'roulette_ui.limit_basket',
      min: limits.Min_LineBet,
      max: limits.Max_LineBet,
      payout: payouts.BasketBet,
    };
  case BET_TYPES.SIX_LINE:
    return {
      name,
      locale: 'roulette_ui.limit_line',
      min: limits.Min_LineBet,
      max: limits.Max_LineBet,
      payout: payouts.LineBet,
    };
  case BET_TYPES.COLUMN:
    return {
      name,
      locale: 'roulette_ui.limit_column',
      min: limits.Min_Dozen_ColumnBet,
      max: limits.Max_Dozen_ColumnBet,
      payout: payouts.ColumnBet,
    };
  case BET_TYPES.DOZEN:
    return {
      name,
      locale: 'roulette_ui.limit_dozen',
      min: limits.Min_Dozen_ColumnBet,
      max: limits.Max_Dozen_ColumnBet,
      payout: payouts.DozenBet,
    };
  case BET_TYPES.RED_BLACK:
    return {
      name,
      locale: 'roulette_ui.limit_red_black',
      min: limits.Min_OutsideBet,
      max: limits.Max_OutsideBet,
      payout: payouts.OutsideBet,
    };
  case BET_TYPES.EVEN_ODD:
    return {
      name,
      locale: 'roulette_ui.limit_even_odd',
      min: limits.Min_OutsideBet,
      max: limits.Max_OutsideBet,
      payout: payouts.OutsideBet,
    };
  case BET_TYPES.HIGH_LOW:
    return {
      name,
      locale: 'roulette_ui.limit_high_low',
      min: limits.Min_OutsideBet,
      max: limits.Max_OutsideBet,
      payout: payouts.OutsideBet,
    };
  default: {
    return { name, min: 0, max: 0, payout: 0, };
  }
  }
};
