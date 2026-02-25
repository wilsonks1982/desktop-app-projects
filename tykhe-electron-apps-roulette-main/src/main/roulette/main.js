/**
 * Name: main.js
 * Author: Wilson Sam
 * Description: Electron Side of the application
 * - Application life cycle
 * - Creating Window
 * - Creating a Menu
 *
 */

import { app, BrowserWindow, globalShortcut, screen } from "electron";
import path from "path";

import MenuBuilder from "./menu.js";

let topperWindow, playerWindow, vtopperWindow;

const createTopperWindow = async (x, y, width, height) => {
  topperWindow = new BrowserWindow({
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

  topperWindow.loadURL(
    `file://${path.resolve(
      __dirname,
      "../../renderer/",
      "roulette/topper/index.html"
    )}?table_id=221002&ip=192.168.1.200`
  );

  // topperWindow.webContents.openDevTools(true);

  // const menuBuilder = new MenuBuilder(topperWindow);
  // menuBuilder.buildMenu();

  topperWindow.on("closed", () => {
    topperWindow = null;
  });
};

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

  vtopperWindow.loadURL(
    `file://${path.resolve(
      __dirname,
      "../../renderer/",
      "roulette/vtopper/index.html"
    )}?table_id=221002&ip=192.168.1.300`
  );

  // vtopperWindow.webContents.openDevTools(true);

  // const menuBuilder = new MenuBuilder(topperWindow);
  // menuBuilder.buildMenu();

  vtopperWindow.on("closed", () => {
    vtopperWindow = null;
  });
};

const createPlayerWindow = async (x, y, width, height) => {
  playerWindow = new BrowserWindow({
    width: width,
    height: height,
    x: x,
    y: y,
    center: true,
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

  //file path taken relative to main /release/app/dist/main/main.js
  playerWindow.loadURL(
    `file://${path.resolve(
      __dirname,
      "../../renderer/",
      "roulette/player/index.html"
    )}?table_id=221002&ip=192.168.1.1`
  );

  playerWindow.webContents.openDevTools(true);

  // const menuBuilder = new MenuBuilder(playerWindow);
  // menuBuilder.buildMenu();

  playerWindow.on("closed", () => {
    playerWindow = null;
  });
};




process.env['ELECTRON_DISABLE_SECURITY_WARNINGS'] = 'true'

app.on("ready", () => {
  const displays = screen.getAllDisplays();
  const externalDisplay = displays.find((display) => {
    return display.bounds.x != 0 || display.bounds.y != 0;
  });
  if (externalDisplay) {
    setTimeout(() => {
      // createTopperWindow(0, 1080 /2, 1920/2 + 700, 1080/2);
      createTopperWindow(0, 1080 /2, 1920/2 , 1080/2);
      createPlayerWindow(0, 0, 1920/2 + 640, 1200/2);
      // createPlayerWindow(0, 0, 1920/2 , 1200/2);
      // createVTopperWindow(1920/2, 0, 1080/2 + 500, 1920/2);
      createVTopperWindow(1920/2, 0, 1080/2 , 1920/2);

    }, 1000);

  } else {

    setTimeout(() => {
      // createTopperWindow(0, 1080 /2, 1920/2 + 700, 1080/2);
      createTopperWindow(0, 1080 /2, 1920/2 , 1080/2);
      createPlayerWindow(0, 0, 1920/2 + 640, 1200/2);
      // createPlayerWindow(0, 0, 1920/2 , 1200/2);
      // createVTopperWindow(1920/2, 0, 1080/2 + 500, 1920/2);
      createVTopperWindow(1920/2, 0, 1080/2 , 1920/2);
    }, 1000);
  }

  // Unregister all shortcuts.
  globalShortcut.unregisterAll();
});
