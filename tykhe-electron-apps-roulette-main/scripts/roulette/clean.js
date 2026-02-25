import {rimrafSync} from 'rimraf';
import webpackPaths from '../../configs/roulette/webpack.paths';
import process from 'process';

const args = process.argv.slice(2);

const commandMap = {
  ['dist/roulette/main']: webpackPaths.distRouletteMainPath,
  ['dist/roulette/topper']: webpackPaths.distRouletteTopperPath,
  ['dist/roulette/vtopper']: webpackPaths.distRouletteVTopperPath,
  ['dist/roulette/admin']: webpackPaths.distRouletteAdminPath,
  ['dist/roulette/player']: webpackPaths.distRoulettePlayerPath,
  ['dist/roulette/tablet']: webpackPaths.distRouletteTabletPath,
};

args.forEach((x) => {
  const pathToRemove = commandMap[x];
  if (pathToRemove !== undefined) {
    rimrafSync(pathToRemove);
  }
});
