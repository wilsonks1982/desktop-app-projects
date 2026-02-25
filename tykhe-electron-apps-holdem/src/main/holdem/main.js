/**
 * Name: main.js
 * Author: Wilson Sam
 * Description: Electron Side of the application
 * - Application life cycle
 * - Creating Window
 * - Creating a Menu
 *
 */

import {app, BrowserWindow, globalShortcut, screen} from "electron";
import {config, which, exec} from "shelljs";
import path from "path";

import MenuBuilder from "./menu.js";
import {table} from "console";

let topperWindow,
    adminWindow,
    tabletWindow = [];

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
            preload: path.join(__dirname, "preload.js")
        }
    });

    topperWindow.loadURL(`file://${
        path.resolve(__dirname, "../../renderer/", "holdem/topper/index.html")
    }`);

    // topperWindow.webContents.openDevTools(true);

    // const menuBuilder = new MenuBuilder(topperWindow);
    // menuBuilder.buildMenu();

    topperWindow.on("closed", () => {
        topperWindow = null;
    });
};

const createAdminWindow = async (x, y, width, height) => {
    adminWindow = new BrowserWindow({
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
            preload: path.join(__dirname, "preload.js")
        }
    });

    // file path taken relative to main /release/app/dist/main/main.js
    adminWindow.loadURL(`file://${
        path.resolve(__dirname, "../../renderer/", "holdem/admin/index.html")
    }`);

    // adminWindow.webContents.openDevTools(true);

    // const menuBuilder = new MenuBuilder(adminWindow);
    // menuBuilder.buildMenu();

    adminWindow.on("closed", () => {
        adminWindow = null;
    });
};

const createTabletWindow = async (x, y, width, height, index, ip) => {
    tabletWindow[index] = new BrowserWindow({
        x: x,
        y: y,
        width: width,
        height: height,

        // center: true,
        // kiosk: true,
        resizable: false,
        fullscreen: false,
        fullscreenable: false,
        frame: false,
        movable: true,
        webPreferences: {
            enableRemoteModule: true,
            nodeIntegration: true,
            contextIsolation: false,
            preload: path.join(__dirname, "preload.js")
        }

    });

    // Can be a proper URL or a local html file
    // Note:for local html file, the path should be relative to the release/app/dist/main/holdem/main.js
    tabletWindow[index].loadURL(`file://${
        path.resolve(__dirname, "../../renderer/holdem/tablet/index.html")
    }?ip=${ip}`)

    //
    // tabletWindow[index].webContents.openDevTools(false);

    const menuBuilder = new MenuBuilder(tabletWindow[index]);
    menuBuilder.buildMenu()


    // Note: Dereference the pointer on window close event
    tabletWindow[index].on("closed", () => tabletWindow[index] = null)

}

process.env['ELECTRON_DISABLE_SECURITY_WARNINGS'] = 'true'

// watch app for a string of 'ready'
app.on("ready", () => {
    const displays = screen.getAllDisplays();
    const externalDisplay = displays.find((display) => {
        return display.bounds.x != 0 || display.bounds.y != 0;
    });
    if (externalDisplay) {
        setTimeout(() => {
            createTopperWindow(0*1920 + 0, 0, (1920 ), (1080) );
            
            createTabletWindow(0 * 1920 + (1920 / 2) -60,  60 , (1920 / 2) , (1200 / 2), 1, "192.168.1.1");
            createTabletWindow(0 * 1920 + (1920 / 2) - 120, 160, (1920 / 2) , (1200 / 2), 2, "192.168.1.2");
            createTabletWindow(0 * 1920 + (1920 / 2) - 180, 260, (1920 / 2) , (1200 / 2), 3, "192.168.1.3");
            createTabletWindow(0 * 1920 + (1920 / 2) - 240, 360, (1920 / 2) , (1200 / 2), 4, "192.168.1.4");
            createTabletWindow(0 * 1920 + (1920 / 2) - 240 - 600, 360, (1920 / 2) , (1200 / 2), 5, "192.168.1.5");
            createTabletWindow(0 * 1920 + (1920 / 2) - 180 - 700, 260, (1920 / 2) , (1200 / 2), 6, "192.168.1.6");
            createTabletWindow(0 * 1920 + (1920 / 2) - 120 - 800, 160, (1920 / 2) , (1200 / 2), 7, "192.168.1.7");
            createTabletWindow(0 * 1920 + (1920 / 2) -60 - 900,  60, (1920 / 2) , (1200 / 2), 8, "192.168.1.8");
            
            createAdminWindow(0*1920 + 1920 /4, 0, (1920 /2 ), 1200 / 2);



        }, 1000);


    } else {
        setTimeout(() => { 
            createTopperWindow(0*1920 + 0, 0, (1920 ), (1080) );
            
            createTabletWindow(0 * 1920 + (1920 / 2) -60,  60 , (1920 / 2) , (1200 / 2), 1, "192.168.1.1");
            createTabletWindow(0 * 1920 + (1920 / 2) - 120, 160, (1920 / 2) , (1200 / 2), 2, "192.168.1.2");
            createTabletWindow(0 * 1920 + (1920 / 2) - 180, 260, (1920 / 2) , (1200 / 2), 3, "192.168.1.3");
            createTabletWindow(0 * 1920 + (1920 / 2) - 240, 360, (1920 / 2) , (1200 / 2), 4, "192.168.1.4");
            createTabletWindow(0 * 1920 + (1920 / 2) - 240 - 600, 360, (1920 / 2) , (1200 / 2), 5, "192.168.1.5");
            createTabletWindow(0 * 1920 + (1920 / 2) - 180 - 700, 260, (1920 / 2) , (1200 / 2), 6, "192.168.1.6");
            createTabletWindow(0 * 1920 + (1920 / 2) - 120 - 800, 160, (1920 / 2) , (1200 / 2), 7, "192.168.1.7");
            createTabletWindow(0 * 1920 + (1920 / 2) -60 - 900,  60, (1920 / 2) , (1200 / 2), 8, "192.168.1.8");
            
            createAdminWindow(0*1920 + 1920 /4, 0, (1920 /2 ), 1200 / 2);

        }, 1000);
    }

    // Unregister all shortcuts.
    globalShortcut.unregisterAll();
});
