import { handleActions } from "redux-actions";
import { mergeDeepRight } from "ramda";
import actions from "../actions/config";

const INITIAL_STATE = {
  preloader: {
    backToHomePage: "Back to home page",
    poweredBy: "Powered by",
    poweredByIconUrl: "tykhe.png",
    preloaderBackgroundUrl: "background.jpg",
    preloaderEnablePowerBy: true,
    preloaderIconUrl: "cadillac.jpg",
  },
  definitions: {
    SITE_BASE: "https://play.livetables.io/",
    LEGACY_SITE_BASE: "https://games.livetables.io/game/",
    SERVER_SERVICES: "https://play.livetables.io/api/roulette/",
    SERVER_URL_LOBBY: "wss://engine.livetables.io:443/GameServer/lobby",
    SERVER_URL_GAMES: "wss://engine.livetables.io:443/GameServer/beta/clients",
    POST_SERVER_URL:
      "internal-single-prod-1-MGE-internal-1757073552.eu-west-1.elb.amazonaws.com:8080/GameServer",
    CHAT_SERVER: "chat.ezugicdn.com",
    CHAT_ROOM: "conference.chat.ezugicdn.com",
    CHAT_API_URL: "https://chatapi.ezugicdn.com",
    REMOTE_ADDR: "103.161.57.17",
    VIDEO_CDN_SERVICE:
      "https://play.livetables.io/api/roulette/getStreams.php",
    OPERATOR_ASSETS: "assets/images/",
    DEALER_IMAGES: "https://recording.ezugicdn.com/Dealer-Images/Single/",
    MACHINE: "play.livetables.io",
    ENABLE_OUTGOING_CALLS: true,
    VERSION: "0",
    GTM_APP_ID: "GTM-NPJTZDD",
  },
  skin: {
    background_color: "#231F20",
    background_text_color: "#ffffff",
    highlight_color: "#ffcc00",
    highlight_text_color: "#000000",
    main_color: "#000000",
    main_text_color: "#ffffff",
  },
  widgets: {
    camera_angle_change: false,
    cashier: false,
    chat: true,
    fullscreen: true,
    game_info: true,
    home: true,
    languages: true,
    live_support: true,
    minilobby: true,
    payouts: true,
    player_history: true,
    settings: true,
    split_screen: false,
    stats: true,
    tips: true,
  },
  roulette: { bet_coverage: "99" },
};

export default handleActions(
  {
    [actions.authParams.set]: (state, { payload }) => ({
      ...state,
      authParams: payload,
    }),
    [actions.definitions.set]: (state, { payload }) => ({
      ...state,
      definitions: payload,
    }),
    [actions.preloader.set]: (state, { payload }) => ({
      ...state,
      preloader: payload,
    }),
    [actions.skin.set]: (state, { payload }) => ({ 
      ...state, 
      skin: payload 
    }),
    [actions.format.set]: (state, { payload }) => ({
      ...state,
      format: payload,
    }),
    [actions.errorCode.set]: (state, { payload }) => ({
      ...state,
      errorCode: payload,
    }),
    [actions.config.set]: (state, { payload }) => ({ 
      ...state, ...payload 
    }),
    [actions.config.update]: (state, { payload }) =>
      mergeDeepRight(state, payload),
  },
  {}
);
