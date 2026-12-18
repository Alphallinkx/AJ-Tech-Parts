import * as migration_20261218_160853_initial_catalog from './20261218_160853_initial_catalog';
import * as migration_20261218_202440_board_forms from './20261218_202440_board_forms';

export const migrations = [
  {
    up: migration_20261218_160853_initial_catalog.up,
    down: migration_20261218_160853_initial_catalog.down,
    name: '20261218_160853_initial_catalog',
  },
  {
    up: migration_20261218_202440_board_forms.up,
    down: migration_20261218_202440_board_forms.down,
    name: '20261218_202440_board_forms'
  },
];
