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

//Holdem Main(src, dist)
const srcHoldemMainPath = path.join(srcMainPath, 'holdem');
const distHoldemMainPath = path.join(distMainPath, 'holdem')

//Holdem Frontends(holdem = {topper, admin, tablet})
const distHoldemPath = path.join(distRendererPath, 'holdem');
const distHoldemTopperPath = path.join(distHoldemPath, 'topper')
const distHoldemAdminPath = path.join(distHoldemPath, 'admin')
const distHoldemTabletPath = path.join(distHoldemPath, 'tablet')


export default {
  rootPath,
  srcPath,
  srcHoldemMainPath,
  srcRendererPath,
  releasePath,
  appPath,
  appPackagePath,
  appNodeModulesPath,
  srcNodeModulesPath,
  buildPath,
  distPath,
  distHoldemMainPath,
  distRendererPath,
  distHoldemTopperPath,
  distHoldemAdminPath,
  distHoldemTabletPath,
};
