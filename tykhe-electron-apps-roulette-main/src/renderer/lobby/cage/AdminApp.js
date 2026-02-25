import React from "react";
import ReactDOM from "react-dom/client";
import { Provider as ReduxProvider } from "react-redux";
import { HashRouter } from "react-router-dom";
import { ChakraProvider } from '@chakra-ui/react'
import { extendTheme, withDefaultColorScheme, withDefaultSize } from "@chakra-ui/react"
import { switchMap, filter} from 'rxjs/operators';
import { from, fromEvent, interval } from 'rxjs';

const root = document.getElementById("root");
const app = document.getElementById("app");

document.body.classList.add("desktop-body");
app.classList.add("desktop-app");


import App from "./App";
import { stateSubject, socketSubject, state$, socket$} from "./streams";
import createStore from "./store";
import './style.js'
import { tap } from "rxjs/operators";
import FileSaver from "file-saver";

function getScaleRatio() {
  const { innerWidth, innerHeight } = window;
  const r = Math.min(innerWidth / 1920, innerHeight / 1200);
  window.scaleRatio = r;
  return r;
}

function scaleUI() {
  app.style.transform = "scale(".concat(getScaleRatio(), ")");
}


// 2. Call `extendTheme` and pass your custom values
const customTheme = extendTheme({
  components: {
    Button: {
      defaultProps: {
        size:'lg',
        // variant:'outline',
        colorScheme:'blue',
        fontSize:'2xl'
      },
    },
  },
  fonts: {
    body: 'Roboto' 
  },
  
  zIndices : {
    hide: -1,
    auto: 'auto',
    base: 0,
    docked: 10,
    dropdown: 100,
    sticky: 110,
    banner: 120,
    overlay: 130,
    modal: 140,
    popover: 150,
    skipLink: 160,
    toast: 170,
    tooltip: 180,
  },

})

class AdminApp {

  //1. Set the device type

  init = () => {
    const {store} = createStore();

    Object.defineProperty(state$, "dispatch", {
      writable: false,
      enumerable: false,
      value: store.dispatch.bind(store),
    });

    store.subscribe(function () {
      stateSubject.next(store.getState());
    });

    
    this.store = store;
    this.mountApp();
    this.setupResponsive();

    // const clicks = fromEvent(document, 'click');
    // const result = clicks.pipe(switchMap(() => interval(1000)));
    // result.subscribe(x => console.log(x));
    // const observable = from([2, 30, 5, 22, 60, 1]);
    // Pipable operators - Creates new observable from an observable
    // Examples: filter,  
    // const greaterThanTen = observable.pipe(filter(x => x > 10));
    // greaterThanTen.subscribe({
    //   next: (value) => console.log("Received", value),
    //   error: (err) => console.log(err),
    //   complete: () => console.log("done")
    // });

    // store.dispatch({type: 'PING', payload: {name: "wilson"}})

    // socket$.subscribe({
    //   next: (value) => {
    //     console.log("Received on socket$" , value)
    //   }
    // })
    // var file = new File(["Hello, world!"], "hello world.txt", {type: "text/plain;charset=utf-8"});
    // FileSaver.saveAs(file);

  };


  //Mount <App /> on DOM root
  mountApp = () => {
      ReactDOM.createRoot(root).render(
        <ChakraProvider theme={customTheme}>
          <ReduxProvider store={this.store}>
            <HashRouter>
              <App />
            </HashRouter>
          </ReduxProvider>
        </ChakraProvider>
      );
  };

  setupResponsive = () => {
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
  }
}

export default AdminApp;
