import { createSlice } from "@reduxjs/toolkit";
import bowser from 'bowser';
import { MEDIA } from "../../constants";
import { ls } from "../../../utils";

const isHandheld = bowser.mobile || bowser.tablet;
const defaultVolume = {
  value: 50,
  muted: false
};

const getInitialVolume = () => {
    if (isHandheld) return { ...defaultVolume,
      value: 100
    };
    const [err, localStorageVolume] = ls.get(MEDIA.VOLUME);
    return err ? defaultVolume : localStorageVolume;
  };

const mediaSlice = createSlice({
    name: 'media',
    initialState: {
        volume: getInitialVolume(),
        gameSounds: true
    },
    reducers: {
        volumeRequest(state, {payload}) {},
        volumeSet(state, {payload}) {},
        volumeSuccess(state, {payload}) {},
        volumeFailure(state, {payload}) {},

        soundSet(state, {payload}) {},
        soundToggle(state, {payload}) {},

        musicSet(state, {payload}) {},
        musicToggle(state, {payload}) {},

        autoPlayMuteSet(state, {payload}) {},

    }
})
const {actions, reducer} = mediaSlice
export {actions}
export const { volumeRequest, volumeSet, volumeSuccess, volumeFailure, soundSet, soundToggle, musicSet, musicToggle, autoPlayMuteSet   } = mediaSlice.actions
export default mediaSlice.reducer