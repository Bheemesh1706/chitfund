import * as migration_001_initial_public_site from './001_initial_public_site';

export const migrations = [
  {
    up: migration_001_initial_public_site.up,
    down: migration_001_initial_public_site.down,
    name: '001_initial_public_site'
  },
];
