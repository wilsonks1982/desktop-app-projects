const path = require('path');

const rootPath = path.join(__dirname, '../..');

const srcPath = path.join(rootPath, 'src');
const releasePath = path.join(rootPath, 'release');

const srcMainPath = path.join(srcPath, 'main');
const srcRendererPath = path.join(srcPath, 'renderer');
const srcNodeModulesPath = path.join(srcPath, 'node_modules');

const appPath = path.join(releasePath, 'app');
const appPackagePath = path.join(appPath, 'package.json');
const appNodeModulesPath = path.join(appPath, 'node_modules');
const distPath = path.join(appPath, 'dist');
const distMainPath = path.join(distPath, 'main');
const distRendererPath = path.join(distPath, 'renderer');

//Lobby
const distLobbyPath = path.join(distRendererPath, 'lobby');
const distCagePath = path.join(distLobbyPath, 'cage');

const srcLobbyMainPath = path.join(srcMainPath, 'lobby')
const distLobbyMainPath = path.join(distMainPath, 'lobby');


const buildPath = path.join(releasePath, 'build');

export default {
  rootPath,
  srcPath,
  srcMainPath,
  srcRendererPath,
  releasePath,
  appPath,
  appPackagePath,
  appNodeModulesPath,
  srcNodeModulesPath,
  buildPath,
  distPath,
  distMainPath,
  distRendererPath,
  distCagePath,
  srcLobbyMainPath,
  distLobbyMainPath
};
