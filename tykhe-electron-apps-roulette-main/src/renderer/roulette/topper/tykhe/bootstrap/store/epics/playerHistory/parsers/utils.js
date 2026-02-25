import df from 'dateformat';
import { omit } from 'ramda';
export const parseDateTime = (date, dateFormat) => {
  const isoDate = new Date(`${(date !== null && date !== void 0 ? date : '').replace(/\s/, 'T')}.000Z`);
  return {
    key: df(isoDate, 'yyyy-mm-dd'),
    day: df(isoDate, 'dddd'),
    dayNo: df(isoDate, 'dd'),
    month: df(isoDate, 'mmmm'),
    date: df(isoDate, dateFormat),
    time: df(isoDate, 'HH:MM:ss')
  };
};
export function formatWinningTotals(bets) {
  return { ...(bets.WinningTotals || {}),
    ...omit(['WinningTotals'], bets)
  };
}
export const BET_TYPES = {
  DOUBLE: 'Double'
};