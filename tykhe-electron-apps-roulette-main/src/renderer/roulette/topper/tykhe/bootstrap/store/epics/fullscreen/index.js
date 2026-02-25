import { combineEpics } from 'redux-observable';
import fullscreenEpic from './fullscreen';
export default combineEpics(fullscreenEpic);