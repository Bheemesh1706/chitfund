import * as migration_001_initial_public_site from './001_initial_public_site';
import * as migration_20260921_150428_reconcile_global_media_governance from './20260921_150428_reconcile_global_media_governance';

export const migrations = [
  {
    up: migration_001_initial_public_site.up,
    down: migration_001_initial_public_site.down,
    name: '001_initial_public_site',
  },
  {
    up: migration_20260921_150428_reconcile_global_media_governance.up,
    down: migration_20260921_150428_reconcile_global_media_governance.down,
    name: '20260921_150428_reconcile_global_media_governance'
  },
];
