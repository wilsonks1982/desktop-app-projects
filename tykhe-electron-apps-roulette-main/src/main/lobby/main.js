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
import { config, which, exec } from "shelljs";
import path from "path";

import MenuBuilder from "./menu.js";

let cageWindow;

const createCageWindow = async (x, y, width, height) => {
  cageWindow = new BrowserWindow({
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
  cageWindow.loadURL(
    `file://${path.resolve(__dirname, "../../renderer/", "lobby/cage/index.html")}`
  );

  cageWindow.webContents.openDevTools(true);

  // const menuBuilder = new MenuBuilder(cageWindow);
  // menuBuilder.buildMenu();

  cageWindow.on("closed", () => {
    cageWindow = null;
  });
};


//watch app for a string of 'ready'
app.on("ready", () => {
  const displays = screen.getAllDisplays();
  const externalDisplay = displays.find((display) => {
    return display.bounds.x != 0 || display.bounds.y != 0;
  });
  if (externalDisplay) {
    setTimeout(() => {
      createCageWindow(0, 0, 1920 / 2 + 630, 1200 / 2);
    }, 1000);
  } else {
    setTimeout(() => {
      createCageWindow(0, 0, 1920 / 2 + 630, 1200 / 2);
    }, 1000);
  }

  // Unregister all shortcuts.
  globalShortcut.unregisterAll();
});

