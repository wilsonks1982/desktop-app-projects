import { EMPTY, from, of } from 'rxjs';
import { catchError, filter, isEmpty, map, mergeMap, pluck, switchMap, tap } from 'rxjs/operators';
import { combineEpics, ofType } from 'redux-observable';
import df from 'dateformat';
import { descend, eqBy, last, prop, propOr, sortWith, unionWith } from 'ramda';
import { formatAmount } from '../../../../../tykhe/utils';
import { AMOUNT_TYPES } from '../../../../../tykhe/constants/es';
import { getDayRoundsHistory, getPlayerHistory, getRoundDetails } from './utils';
import { authSelector, currentLanguageSelector, formatSelector, gamesLocaleSelector, gameTypesSelector, playerHistorySelector } from '../../selectors';

import { playerHistoryActions } from '../../slices';
import { notificationActions } from '../../slices';

const sortByRoundId = sortWith([descend(prop('roundId'))]);

const toISODate = (date, isDay) => isDay ? date.replace(/-/g, '/') : `${date.replace(/\s/, 'T')}.000Z`;

const parseDateTime = (dateTime, dateFormat, isDay = false) => {
  const dateObj = new Date(toISODate(dateTime !== null && dateTime !== void 0 ? dateTime : '', isDay));
  return {
    key: df(dateObj, 'yyyy-mm-dd'),
    day: df(dateObj, 'dddd'),
    // Day of the week as its full name.
    dayNo: df(dateObj, 'dd'),
    // Day of the month as digits; leading zero for single-digit days.
    month: df(dateObj, 'mmmm'),
    // Month as a three-letter abbreviation.
    date: df(dateObj, dateFormat, true),
    // convert local time to UTC
    time: df(dateObj, 'HH:MM:ss', true) // convert local time to UTC

  };
};

const localTimeWithTimezoneOffset = (date = new Date()) => {
  const localTime = date.getTime();
  const localOffset = date.getTimezoneOffset() * 60 * 1000; // timezone offset in milliseconds

  return Math.floor((localTime - localOffset) / 1000); // local time seconds since epoch time
};

const onHistoryError = error => of(
  notificationActions.notificationAdd({ message: 'notifications.failed_getting_history' }),
  playerHistoryActions.PlayerHistoryFailure(error));



const playerHistoryEpic = (action$, state$) =>
  action$.pipe(
    ofType(playerHistoryActions.PlayerHistoryRequest),
    tap(() => console.log("playerHistoryEpic Triggered")),
    switchMap(() => {
      const { identifier } = authSelector(state$.value);
      const { lastRequestTime, expandedDay } = playerHistorySelector(state$.value);
      const { dateFormat = 'yyyy-mm-dd', ...format } = formatSelector(state$.value);
      return from(getPlayerHistory({
        identifier,
        time_period: lastRequestTime ? Date.now() / 1000 - lastRequestTime : 60 * 60 * 24 * 180,
        current_time: localTimeWithTimezoneOffset() // local time in seconds
      })).pipe(
        mergeMap(({ result: daysHistory = [], error_code: errorCode, error_message: errorMessage }) => {

          if (errorCode || errorMessage) {
            return of(
              notificationActions.notificationAdd({ message: 'notifications.failed_getting_history' }),
              playerHistoryActions.PlayerHistoryFailure({ code: errorCode, message: errorMessage, label: errorMessage }));
          }

          if (daysHistory.length === 0) { return EMPTY; }

          const newEntries = daysHistory.map((e, i) => {
            var _e$SessionCurrency;

            return {
              index: i,
              _bet: +e.bet,
              _win: +e.win,
              _date: e.date,
              roundsNumber: +e.rounds,
              ...parseDateTime(e.day, dateFormat, true),
              bet: formatAmount(e.bet, AMOUNT_TYPES.BET, format, e.SessionCurrency),
              win: formatAmount(e.win, AMOUNT_TYPES.BET, format, e.SessionCurrency),
              currency: (_e$SessionCurrency = e.SessionCurrency) !== null && _e$SessionCurrency !== void 0 ? _e$SessionCurrency : '',
              rounds: []
            };
          });


          const {
            totalBet,
            totalWin,
            totalRoundsPlayed
          } = newEntries.reduce((acc, {
            _bet = 0,
            _win = 0,
            roundsNumber = 0
          }) => ({
            totalBet: acc.totalBet + _bet,
            totalWin: acc.totalWin + _win,
            totalRoundsPlayed: acc.totalRoundsPlayed + roundsNumber
          }), {
            totalBet: 0,
            totalWin: 0,
            totalRoundsPlayed: 0
          });

          return of(
            playerHistoryActions.PlayerHistorySuccess({
              days: newEntries.reduce((acc, curr) => ({ ...acc, [curr.key]: curr }), {}),
              totalBet: formatAmount(totalBet, AMOUNT_TYPES.BET, format, (newEntries[0] || {}).currency),
              totalWin: formatAmount(totalWin, AMOUNT_TYPES.BET, format, (newEntries[0] || {}).currency),
              played: totalRoundsPlayed,
              lastRequestTime: Date.now() / 1000
            }),
            ...(expandedDay ? [playerHistoryActions.PlayerHistoryRequestRound({ day: expandedDay })] : [])
          );
        }),
        filter(isEmpty),
        catchError(onHistoryError));
    }));



const roundsHistoryEpic = (action$, state$) => action$.pipe(
  ofType(playerHistoryActions.PlayerHistoryRequestRound),
  pluck('payload'),
  switchMap(({ day, loadMore = false }) => {
    var _last;

    const state = state$.value;
    const { identifier } = authSelector(state);
    const history = playerHistorySelector(state);
    const gameTypes = gameTypesSelector(state);
    const gameLocales = gamesLocaleSelector(state);
    const { dateFormat = 'yyyy-mm-dd', ...format } = formatSelector(state);
    const prevRounds = propOr([], day, history.rounds);

    const oldestRoundParam = loadMore ? {
      oldest_round_id: (_last = last(prevRounds)) === null || _last === void 0 ? void 0 : _last.roundId
    } : {};

    return from(getDayRoundsHistory({
      identifier,
      day,
      ...oldestRoundParam,
      current_time: localTimeWithTimezoneOffset() // local time in seconds
    })).pipe(
      mergeMap(({
        result: { player_history: roundsHistory = [] } = {},
        error_code: errorCode,
        error_message: errorMessage
      }) => {


        if (errorCode || errorMessage || roundsHistory.length === 0) {
          return of(
            notificationActions.notificationAdd({ message: 'notifications.failed_getting_history' }),
            playerHistoryActions.PlayerHistoryFailure({ code: errorCode, message: errorMessage, label: errorMessage })
          );
        }

        const entries = roundsHistory.map((e, i) => {
          var _ref, _gameTypes$e$game_id, _ref2, _gameTypes$e$game_id2, _e$currency;

          return {
            index: i,
            _bet: e.bet,
            _win: e.win,
            _date: e.date,
            ...parseDateTime(e.date, dateFormat),
            roundId: e.round_id,
            gameId: +e.game_id,
            tableId: e.table_id,
            gameName: gameLocales[(_ref = (_gameTypes$e$game_id = gameTypes[+e.game_id]) !== null && _gameTypes$e$game_id !== void 0 ? _gameTypes$e$game_id : {}) === null || _ref === void 0 ? void 0 : _ref.name] || ((_ref2 = (_gameTypes$e$game_id2 = gameTypes[+e.game_id]) !== null && _gameTypes$e$game_id2 !== void 0 ? _gameTypes$e$game_id2 : {}) === null || _ref2 === void 0 ? void 0 : _ref2.serverName),
            bet: formatAmount(e.bet, AMOUNT_TYPES.BET, format, e.currency),
            win: formatAmount(e.win, AMOUNT_TYPES.BET, format, e.currency),
            currency: (_e$currency = e.currency) !== null && _e$currency !== void 0 ? _e$currency : ''
          };
        }); // combine old rounds list with new rounds list

        const newRounds = unionWith(eqBy(prop('roundId')), entries, prevRounds);

        return of(
          playerHistoryActions.PlayerHistorySuccess({
            rounds: {
              ...history.rounds,
              [day]: sortByRoundId(newRounds)
            },
            expandedDay: day
          }));
      }), catchError(onHistoryError));
  }));

const roundDetailsEpic = (action$, state$) => action$.pipe(
  ofType(playerHistoryActions.RoundDetailsRequest),
  pluck('payload'),
  filter(({ roundId }) => {
    const { roundDetails: { [roundId]: existing } = {} } = playerHistorySelector(state$.value);
    const { code: languageCode } = currentLanguageSelector(state$.value);
    return !existing || existing.currentLanguage !== languageCode || existing.error;
  }),
  map(payload => {
    const { identifier } = authSelector(state$.value);
    return {
      ...payload,
      identifier,
      current_time: localTimeWithTimezoneOffset() // local time in seconds
    };
  }),
  switchMap(payload =>
    from(getRoundDetails(payload, state$.value)).pipe(
      map(data => {
        if (!data) {
          return playerHistoryActions.RoundDetailsFailure({[payload.roundId]: {error: true}});
        }

        const {dateFormat = 'yyyy-mm-dd',...format} = formatSelector(state$.value);
        const {code: languageCode} = currentLanguageSelector(state$.value);
        data.formattedStartBalance = formatAmount(data.startBalance, AMOUNT_TYPES.BET, format, data.currency);
        data.formattedEndBalance = formatAmount(data.endBalance, AMOUNT_TYPES.BET, format, data.currency);
        data.startDateTime = df(toISODate(data.startDateTime), `${dateFormat} HH:MM:ss`, true);
        data.endDateTime = df(toISODate(data.endDateTime), `${dateFormat} HH:MM:ss`, true);
        data.currentLanguage = languageCode;

        return playerHistoryActions.RoundDetailsSuccess({[payload.roundId]: data});
      }), 
      catchError(() => of(playerHistoryActions.RoundDetailsFailure({[payload.roundId]: {error: true}
      })))
  ))
);

export default combineEpics(playerHistoryEpic, roundsHistoryEpic, roundDetailsEpic);