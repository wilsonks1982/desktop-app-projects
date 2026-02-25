import {rimrafSync} from 'rimraf';
import webpackPaths from '../../configs/holdem/webpack.paths';
import process from 'process';

const args = process.argv.slice(2);

const commandMap = {
  ['dist/holdem/main']: webpackPaths.distHoldemMainPath,
  ['dist/holdem/topper']: webpackPaths.distHoldemTopperPath,
  ['dist/holdem/admin']: webpackPaths.distHoldemAdminPath,
  ['dist/holdem/tablet']: webpackPaths.distHoldemTabletPath,
};

args.forEach((x) => {
  const pathToRemove = commandMap[x];
  if (pathToRemove !== undefined) {
    rimrafSync(pathToRemove);
  }
});
