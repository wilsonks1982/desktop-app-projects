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

let topperWindow;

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
      "holdem/topper/index.html"
    )}`
  );

  topperWindow.webContents.openDevTools(true);

  // const menuBuilder = new MenuBuilder(topperWindow);
  // menuBuilder.buildMenu();

  topperWindow.on("closed", () => {
    topperWindow = null;
  });
};


process.env['ELECTRON_DISABLE_SECURITY_WARNINGS'] = 'true'

//watch app for a string of 'ready'
app.on("ready", () => {
  const displays = screen.getAllDisplays();
  const externalDisplay = displays.find((display) => {
    return display.bounds.x != 0 || display.bounds.y != 0;
  });
  if (externalDisplay) {
    setTimeout(() => {
      createTopperWindow(2*1920 + 0, 0, (1920 / 2) + 550, 1080 / 2);
    }, 1000);


  } else {
    setTimeout(() => {
      createTopperWindow(0, 0, 1920 / 2, 1080 / 2);
    }, 1000);
  }

  // Unregister all shortcuts.
  globalShortcut.unregisterAll();
});
