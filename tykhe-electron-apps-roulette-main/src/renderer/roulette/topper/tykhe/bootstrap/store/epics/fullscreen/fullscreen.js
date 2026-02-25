/* eslint-disable no-shadow */
import { from, of } from 'rxjs';
import { map, switchMap, catchError } from 'rxjs/operators';
import { ofType } from 'redux-observable';
import screenfull from 'screenfull';
import { fullscreenFailure, fullscreenRequest, fullscreenSuccess } from '../../slices/headerSlice';

const toggleFullscreen = ({on}) => new Promise((resolve, reject) => {
  if (screenfull.isEnabled) {
    try {
      if (on == null) {
        screenfull.toggle();
      } else {
        on ? screenfull.request() : screenfull.exit();
      }

      resolve(true);
    } catch (e) {
      reject(e);
    }
  } else {
    reject(new Error('Fullscreen is not available!'));
  }
});

export default (action$ => action$.pipe(
    ofType(fullscreenRequest), 
    switchMap(({payload}) => 
        from(toggleFullscreen(payload)).pipe(
            map(ok => ({ok})), catchError(e => of({ok: false, message: e.message}))
        )
    ), 
    map(({ok,message}) => ok ? fullscreenSuccess() : fullscreenFailure({message}))));