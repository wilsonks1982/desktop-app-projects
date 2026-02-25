import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";

import "normalize.css";
import "./styles";

import { setDevice } from "./util";
import App from "./App";
import config from "./config";

import createStore from "./store";
import { stateSubject, state$, socket$ } from "./streams";
export { state$, socket$ };
export { actions, constants, selectors } from './store';

export * from './theme';
export * from './hooks';
export * from './providers'
export * from './contexts';


const bootstrap = function bootstrap(compileConfig) {
  const root = document.getElementById("root");
  const app = document.getElementById("app");

  setDevice();

  const _config = compileConfig();
  const {store: { epics, reducers }} = _config;
  Object.assign(config, _config);

  function getScaleRatio() {
    const { innerWidth, innerHeight } = window;
    const r = Math.min(innerWidth / 1440, innerHeight / 810);
    window.scaleRatio = r;
    return r;
  }

  function scaleUI() {
    app.style.transform = "scale(".concat(getScaleRatio(), ")");
  }

  function render() {
    const { store } = createStore({ reducers, epics });


    Object.defineProperty(state$, "dispatch", {
      writable: false,
      enumerable: false,
      value: store.dispatch.bind(store),
    });

    store.subscribe(function () {stateSubject.next(store.getState())});

    document.body.classList.add("desktop-body");
    app.classList.add("desktop-app");

    var timeout;
    window.addEventListener(
      "resize",
      function () {
        if (timeout) {
          window.cancelAnimationFrame(timeout);
        }

        timeout = window.requestAnimationFrame(scaleUI);
      },
      false
    );

    scaleUI();

    
    ReactDOM.createRoot(root).render(
      <Provider store={store}>
        <App />
      </Provider>, 
    )
  }

  render();
};

export default bootstrap;
