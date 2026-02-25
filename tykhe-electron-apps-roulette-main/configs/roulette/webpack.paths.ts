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
const buildPath = path.join(releasePath, 'build');

//Roulette Specific Main
const srcRouletteMainPath = path.join(srcMainPath, 'roulette');
const distRouletteMainPath = path.join(distMainPath, 'roulette')

//Roulette Specific dist paths
const distRoulettePath = path.join(distRendererPath, 'roulette');
const distRouletteTopperPath = path.join(distRoulettePath, 'topper')
const distRouletteVTopperPath = path.join(distRoulettePath, 'vtopper')
const distRouletteAdminPath = path.join(distRoulettePath, 'admin')
const distRoulettePlayerPath = path.join(distRoulettePath, 'player')
const distRouletteTabletPath = path.join(distRoulettePath, 'tablet')


export default {
  rootPath,
  srcPath,
  srcRouletteMainPath,
  srcRendererPath,
  releasePath,
  appPath,
  appPackagePath,
  appNodeModulesPath,
  srcNodeModulesPath,
  buildPath,
  distPath,
  distRouletteMainPath,
  distRendererPath,
  distRouletteTopperPath,
  distRouletteVTopperPath,
  distRouletteAdminPath,
  distRoulettePlayerPath,
  distRouletteTabletPath,
};
