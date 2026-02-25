/*
* *********************************************************************************************************************************************************************
* Copyright (c) 2017 Tykhe Gaming Private Limited - All Rights Reserved

Licensed under the Software License Agreement (the "License") of Tykhe Gaming Private Limited.
You may not use this file except in compliance with the License.
You may obtain a copy of the License at http://tykhegaming.github.io/LICENSE.txt.

NOTICE
ALL INFORMATION CONTAINED HEREIN IS, AND REMAINS THE PROPERTY OF TYKHE GAMING PRIVATE LIMITED.
THE INTELLECTUAL AND TECHNICAL CONCEPTS CONTAINED HEREIN ARE PROPRIETARY TO TYKHE GAMING PRIVATE LIMITED AND ARE PROTECTED BY TRADE SECRET OR COPYRIGHT LAW.
DISSEMINATION OF THIS INFORMATION OR REPRODUCTION OF THIS MATERIAL IS STRICTLY FORBIDDEN UNLESS PRIOR WRITTEN PERMISSION IS OBTAINED FROM TYKHE GAMING PRIVATE LIMITED.

* **********************************************************************************************************************************************************************
* Change History
* **********************************************************************************************************************************************************************
* |     Date      |     Name     |      Change     |      Details
* |  14/11/2024   | Wilson Sam   |     Created     |  First Milestone
* **********************************************************************************************************************************************************************
* */

import { app, BrowserWindow, globalShortcut, screen, net } from "electron";
const axios = require("axios");
import {
  configureStore,
  compose,
  applyMiddleware,
  combineReducers,
} from "@reduxjs/toolkit";

import logger from "redux-logger";
import wheelSlice, {
  wheelOpened,
  wheelLocked,
  wheelClosed,
  WinNumber,
  DigitPressed,
  DigitReset,
} from "./slices/wheel";
import path from "path";

import MenuBuilder from "./menu.js";

let vtopperWindow;

export const store = configureStore({
  reducer: {
    wheel: wheelSlice.reducer,
  },
  // middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(logger),
  devTools: false,
  preloadedState: {},
});

async function makePostRequestPlaceYourBets() {
  const payload = {
    MessageType: "Opened",
    result: "-1",
  };
  const response = await axios.post(
    "http://localhost:9000/api/roulette/message",
    payload
  );

  store.dispatch(wheelOpened());
}

async function makePostRequestNoMoreBets() {
  const payload = {
    MessageType: "Locked",
    result: "-1",
  };
  const response = await axios.post(
    "http://localhost:9000/api/roulette/message",
    payload
  );

  store.dispatch(wheelLocked());
}

async function makePostRequestWinNumber() {
  const payload = {
    MessageType: "Closed",
    result: `${store.getState().wheel.number}`,
  };
  const response = await axios.post(
    "http://localhost:9000/api/roulette/message",
    payload
  );

  store.dispatch(wheelClosed());
}

async function makePostRequestMinBet() {
  const payload = {
    MessageType: "MinBet",
    result: `${+store.getState().wheel.digits}`,
  };
  const response = await axios.post(
    "http://localhost:9000/api/roulette/message",
    payload
  );
  store.dispatch(DigitReset());
}

async function makePostRequestMaxBet() {
  const payload = {
    MessageType: "MaxBet",
    result: `${+store.getState().wheel.digits}`,
  };
  const response = await axios.post(
    "http://localhost:9000/api/roulette/message",
    payload
  );
  store.dispatch(DigitReset());
}

async function makePostRequestTitle() {
  const payload = {
    MessageType: "Title",
    result: `${store.getState().wheel.digits}`,
  };
  const response = await axios.post(
    "http://localhost:9000/api/roulette/message",
    payload
  );
  store.dispatch(DigitReset());
}

const createVTopperWindow = async (x, y, width, height) => {
  vtopperWindow = new BrowserWindow({
    width: width,
    height: height,
    x: x,
    y: y,
    // center: true,
    // kiosk: true,
    resizable: false,
    fullscreen: false,
    fullscreenable: false,
    frame: false,
    webPreferences: {
      enableRemoteModule: true,
      nodeIntegration: true,
      contextIsolation: false,
      preload: path.join(__dirname, "preload.js"),
    },
  });

  // To load a URL in an Electron application window, you need to utilize the BrowserWindow module.
  // Below are the steps to create a window that loads a specific URL instead of a local HTML file.

  //load a specific URL
  // vtopperWindow.loadURL("http://localhost:9000/roulette/vtopper"); // Replace with your desired URL

  // vtopperWindow.loadFile('index.html'); // Load your HTML file here
  vtopperWindow.loadURL(
    `file://${path.resolve(
      __dirname,
      "../../renderer/",
      "roulette/vtopper/index.html"
    )}?table_id=221002&ip=192.168.1.200`
  );

  // Register a global shortcut
  // In Electron, the first parameter of the globalShortcut.register method is referred to as the
  // accelerator. This parameter defines the keyboard shortcut that you want to register globally
  // within your application. The accelerator is specified as a string that represents the key
  // combination.

  globalShortcut.register("numsub", () => {
    console.log("numsub is pressed");
    console.log(`wheel.digits => ${+store.getState().wheel.digits}`);
    makePostRequestTitle();
  });

  globalShortcut.register("numadd", () => {
    console.log("numadd is pressed.");
  });

  globalShortcut.register("nummult", () => {
    console.log("nummult is pressed");
    console.log(`wheel.digits => ${+store.getState().wheel.digits}`);
    makePostRequestMaxBet();
  });

  globalShortcut.register("numdiv", () => {
    console.log("numdiv is pressed");
    console.log(`wheel.digits => ${+store.getState().wheel.digits}`);
    makePostRequestMinBet();
  });

  globalShortcut.register("numdec", () => {
    console.log("numdec is pressed");
    switch (store.getState().wheel.state) {
      case "IDLE":
        makePostRequestPlaceYourBets();
        break;
      case "OPENED":
        makePostRequestNoMoreBets();
        break;
      case "LOCKED":
        if (
          store.getState().wheel.number > -1 &&
          store.getState().wheel.number < 37
        ) {
          makePostRequestWinNumber();
        }
        break;
      case "CLOSED":
        makePostRequestPlaceYourBets();
        break;
      default:
    }
  });

  globalShortcut.register("num0", () => {
    console.log("num0 is pressed");
    store.dispatch(DigitPressed("0"));

    switch (store.getState().wheel.state) {
      case "IDLE":
        break;
      case "OPENED":
        break;
      case "LOCKED":
        switch (store.getState().wheel.number) {
          case -1:
            store.dispatch(WinNumber(0));
            break;
          case 0:
            store.dispatch(WinNumber(0));
            break;
          case 1:
            store.dispatch(WinNumber(10));
            break;
          case 2:
            store.dispatch(WinNumber(20));
            break;
          case 3:
            store.dispatch(WinNumber(30));
            break;
          case 4:
            store.dispatch(WinNumber(-1));
            break;
          case 5:
            store.dispatch(WinNumber(-1));
            break;
          case 6:
            store.dispatch(WinNumber(-1));
            break;
          case 7:
            store.dispatch(WinNumber(-1));
            break;
          case 8:
            store.dispatch(WinNumber(-1));
            break;
          case 9:
            store.dispatch(WinNumber(-1));
            break;
          default:
            store.dispatch(WinNumber(-1));
            break;
        }
        break;
      case "CLOSED":
        break;
      default:
    }
  });

  globalShortcut.register("num1", () => {
    console.log("num1 is pressed");
    store.dispatch(DigitPressed("1"));

    switch (store.getState().wheel.state) {
      case "IDLE":
        break;
      case "OPENED":
        break;
      case "LOCKED":
        switch (store.getState().wheel.number) {
          case -1:
            store.dispatch(WinNumber(1));
            break;
          case 0:
            store.dispatch(WinNumber(1));
            break;
          case 1:
            store.dispatch(WinNumber(11));
            break;
          case 2:
            store.dispatch(WinNumber(21));
            break;
          case 3:
            store.dispatch(WinNumber(31));
            break;
          case 4:
            store.dispatch(WinNumber(-1));
            break;
          case 5:
            store.dispatch(WinNumber(-1));
            break;
          case 6:
            store.dispatch(WinNumber(-1));
            break;
          case 7:
            store.dispatch(WinNumber(-1));
            break;
          case 8:
            store.dispatch(WinNumber(-1));
            break;
          case 9:
            store.dispatch(WinNumber(-1));
            break;
          default:
            store.dispatch(WinNumber(-1));
            break;
        }
        break;
      case "CLOSED":
        break;
      default:
    }
  });

  globalShortcut.register("num2", () => {
    console.log("num2 is pressed");
    store.dispatch(DigitPressed("2"));

    switch (store.getState().wheel.state) {
      case "IDLE":
        break;
      case "OPENED":
        break;
      case "LOCKED":
        switch (store.getState().wheel.number) {
          case -1:
            store.dispatch(WinNumber(2));
            break;
          case 0:
            store.dispatch(WinNumber(2));
            break;
          case 1:
            store.dispatch(WinNumber(12));
            break;
          case 2:
            store.dispatch(WinNumber(22));
            break;
          case 3:
            store.dispatch(WinNumber(32));
            break;
          case 4:
            store.dispatch(WinNumber(-1));
            break;
          case 5:
            store.dispatch(WinNumber(-1));
            break;
          case 6:
            store.dispatch(WinNumber(-1));
            break;
          case 7:
            store.dispatch(WinNumber(-1));
            break;
          case 8:
            store.dispatch(WinNumber(-1));
            break;
          case 9:
            store.dispatch(WinNumber(-1));
            break;
          default:
            store.dispatch(WinNumber(-1));
            break;
        }
        break;
      case "CLOSED":
        break;
      default:
    }
  });

  globalShortcut.register("num3", () => {
    console.log("num3 is pressed");
    store.dispatch(DigitPressed("3"));

    switch (store.getState().wheel.state) {
      case "IDLE":
        break;
      case "OPENED":
        break;
      case "LOCKED":
        switch (store.getState().wheel.number) {
          case -1:
            store.dispatch(WinNumber(3));
            break;
          case 0:
            store.dispatch(WinNumber(3));
            break;
          case 1:
            store.dispatch(WinNumber(13));
            break;
          case 2:
            store.dispatch(WinNumber(23));
            break;
          case 3:
            store.dispatch(WinNumber(33));
            break;
          case 4:
            store.dispatch(WinNumber(-1));
            break;
          case 5:
            store.dispatch(WinNumber(-1));
            break;
          case 6:
            store.dispatch(WinNumber(-1));
            break;
          case 7:
            store.dispatch(WinNumber(-1));
            break;
          case 8:
            store.dispatch(WinNumber(-1));
            break;
          case 9:
            store.dispatch(WinNumber(-1));
            break;
          default:
            store.dispatch(WinNumber(-1));
            break;
        }
        break;
      case "CLOSED":
        break;
      default:
    }
  });

  globalShortcut.register("num4", () => {
    console.log("num4 is pressed");
    store.dispatch(DigitPressed("4"));

    switch (store.getState().wheel.state) {
      case "IDLE":
        break;
      case "OPENED":
        break;
      case "LOCKED":
        switch (store.getState().wheel.number) {
          case -1:
            store.dispatch(WinNumber(4));
            break;
          case 0:
            store.dispatch(WinNumber(4));
            break;
          case 1:
            store.dispatch(WinNumber(14));
            break;
          case 2:
            store.dispatch(WinNumber(24));
            break;
          case 3:
            store.dispatch(WinNumber(34));
            break;
          case 4:
            store.dispatch(WinNumber(-1));
            break;
          case 5:
            store.dispatch(WinNumber(-1));
            break;
          case 6:
            store.dispatch(WinNumber(-1));
            break;
          case 7:
            store.dispatch(WinNumber(-1));
            break;
          case 8:
            store.dispatch(WinNumber(-1));
            break;
          case 9:
            store.dispatch(WinNumber(-1));
            break;
          default:
            store.dispatch(WinNumber(-1));
            break;
        }
        break;
      case "CLOSED":
        break;
      default:
    }
  });

  globalShortcut.register("num5", () => {
    console.log("num5 is pressed");
    store.dispatch(DigitPressed("5"));

    switch (store.getState().wheel.state) {
      case "IDLE":
        break;
      case "OPENED":
        break;
      case "LOCKED":
        switch (store.getState().wheel.number) {
          case -1:
            store.dispatch(WinNumber(5));
            break;
          case 0:
            store.dispatch(WinNumber(5));
            break;
          case 1:
            store.dispatch(WinNumber(15));
            break;
          case 2:
            store.dispatch(WinNumber(25));
            break;
          case 3:
            store.dispatch(WinNumber(35));
            break;
          case 4:
            store.dispatch(WinNumber(-1));
            break;
          case 5:
            store.dispatch(WinNumber(-1));
            break;
          case 6:
            store.dispatch(WinNumber(-1));
            break;
          case 7:
            store.dispatch(WinNumber(-1));
            break;
          case 8:
            store.dispatch(WinNumber(-1));
            break;
          case 9:
            store.dispatch(WinNumber(-1));
            break;
          default:
            store.dispatch(WinNumber(-1));
            break;
        }
        break;
      case "CLOSED":
        break;
      default:
    }
  });

  globalShortcut.register("num6", () => {
    console.log("num6 is pressed");
    store.dispatch(DigitPressed("6"));

    switch (store.getState().wheel.state) {
      case "IDLE":
        break;
      case "OPENED":
        break;
      case "LOCKED":
        switch (store.getState().wheel.number) {
          case -1:
            store.dispatch(WinNumber(6));
            break;
          case 0:
            store.dispatch(WinNumber(6));
            break;
          case 1:
            store.dispatch(WinNumber(16));
            break;
          case 2:
            store.dispatch(WinNumber(26));
            break;
          case 3:
            store.dispatch(WinNumber(36));
            break;
          case 4:
            store.dispatch(WinNumber(-1));
            break;
          case 5:
            store.dispatch(WinNumber(-1));
            break;
          case 6:
            store.dispatch(WinNumber(-1));
            break;
          case 7:
            store.dispatch(WinNumber(-1));
            break;
          case 8:
            store.dispatch(WinNumber(-1));
            break;
          case 9:
            store.dispatch(WinNumber(-1));
            break;
          default:
            store.dispatch(WinNumber(-1));
            break;
        }
        break;
      case "CLOSED":
        break;
      default:
    }
  });

  globalShortcut.register("num7", () => {
    console.log("num7 is pressed");
    store.dispatch(DigitPressed("7"));

    switch (store.getState().wheel.state) {
      case "IDLE":
        break;
      case "OPENED":
        break;
      case "LOCKED":
        switch (store.getState().wheel.number) {
          case -1:
            store.dispatch(WinNumber(7));
            break;
          case 0:
            store.dispatch(WinNumber(7));
            break;
          case 1:
            store.dispatch(WinNumber(17));
            break;
          case 2:
            store.dispatch(WinNumber(27));
            break;
          case 3:
            store.dispatch(WinNumber(-1));
            break;
          case 4:
            store.dispatch(WinNumber(-1));
            break;
          case 5:
            store.dispatch(WinNumber(-1));
            break;
          case 6:
            store.dispatch(WinNumber(-1));
            break;
          case 7:
            store.dispatch(WinNumber(-1));
            break;
          case 8:
            store.dispatch(WinNumber(-1));
            break;
          case 9:
            store.dispatch(WinNumber(-1));
            break;
          default:
            store.dispatch(WinNumber(-1));
            break;
        }
        break;
      case "CLOSED":
        break;
      default:
    }
  });

  globalShortcut.register("num8", () => {
    console.log("num8 is pressed");
    store.dispatch(DigitPressed("8"));

    switch (store.getState().wheel.state) {
      case "IDLE":
        break;
      case "OPENED":
        break;
      case "LOCKED":
        switch (store.getState().wheel.number) {
          case -1:
            store.dispatch(WinNumber(8));
            break;
          case 0:
            store.dispatch(WinNumber(8));
            break;
          case 1:
            store.dispatch(WinNumber(18));
            break;
          case 2:
            store.dispatch(WinNumber(28));
            break;
          case 3:
            store.dispatch(WinNumber(-1));
            break;
          case 4:
            store.dispatch(WinNumber(-1));
            break;
          case 5:
            store.dispatch(WinNumber(-1));
            break;
          case 6:
            store.dispatch(WinNumber(-1));
            break;
          case 7:
            store.dispatch(WinNumber(-1));
            break;
          case 8:
            store.dispatch(WinNumber(-1));
            break;
          case 9:
            store.dispatch(WinNumber(-1));
            break;
          default:
            store.dispatch(WinNumber(-1));
            break;
        }
        break;
      case "CLOSED":
        break;
      default:
    }
  });

  globalShortcut.register("num9", () => {
    console.log("num9 is pressed..");
    store.dispatch(DigitPressed("9"));
    switch (store.getState().wheel.state) {
      case "IDLE":
        break;
      case "OPENED":
        break;
      case "LOCKED":
        switch (store.getState().wheel.number) {
          case -1:
            store.dispatch(WinNumber(9));
            break;
          case 0:
            store.dispatch(WinNumber(9));
            break;
          case 1:
            store.dispatch(WinNumber(19));
            break;
          case 2:
            store.dispatch(WinNumber(29));
            break;
          case 3:
            store.dispatch(WinNumber(-1));
            break;
          case 4:
            store.dispatch(WinNumber(-1));
            break;
          case 5:
            store.dispatch(WinNumber(-1));
            break;
          case 6:
            store.dispatch(WinNumber(-1));
            break;
          case 7:
            store.dispatch(WinNumber(-1));
            break;
          case 8:
            store.dispatch(WinNumber(-1));
            break;
          case 9:
            store.dispatch(WinNumber(-1));
            break;
          default:
            store.dispatch(WinNumber(-1));
            break;
        }
        break;
      case "CLOSED":
        break;
      default:
    }
  });

  // vtopperWindow.webContents.openDevTools(true);

  // const menuBuilder = new MenuBuilder(topperWindow);
  // menuBuilder.buildMenu();

  vtopperWindow.on("closed", () => {
    vtopperWindow = null;
  });
};

process.env["ELECTRON_DISABLE_SECURITY_WARNINGS"] = "true";

// To implement keyboard shortcuts in an Electron application, you can use the globalShortcut
// module provided by Electron. This allows you to register shortcuts that can trigger specific
// functions or actions within your app, even when it is not in focus.

app.on("ready", () => {
  const displays = screen.getAllDisplays();
  const externalDisplay = displays.find((display) => {
    return display.bounds.x != 0 || display.bounds.y != 0;
  });
  if (externalDisplay) {
    setTimeout(() => {
      createVTopperWindow(1920 / 2, 0, 1080 / 2, 1920 / 2);
    }, 1000);
  } else {
    setTimeout(() => {
      // createVTopperWindow(1920 / 2, 0, 1080 / 2 + 550, 1920 / 2);
      createVTopperWindow(1920 / 2, 0, 1080 / 2, 1920 / 2);
      // createVTopperWindow(1920 / 2, 0, 1080, 1920);
    }, 1000);
  }

  // Unregister all shortcuts.
  globalShortcut.unregisterAll();
});
