import * as migration_001_initial_public_site from './001_initial_public_site';
import * as migration_20260921_150428_reconcile_global_media_governance from './20260921_150428_reconcile_global_media_governance';
import * as migration_20260922_000000_encrypt_preview_enquiry_sink from './20260922_000000_encrypt_preview_enquiry_sink';
import * as migration_20261119_000000_owner_confirmed_branch_contact from './20261119_000000_owner_confirmed_branch_contact';
import * as migration_20261119_000100_branch_directions_url from './20261119_000100_branch_directions_url';
import * as migration_20261121_000000_open_group_status from './20261121_000000_open_group_status';
import * as migration_20261121_120000_media_object_key from './20261121_120000_media_object_key';
import * as migration_20261127_000000_chit_sanction_switch from './20261127_000000_chit_sanction_switch';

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
  {
    up: migration_20260922_000000_encrypt_preview_enquiry_sink.up,
    down: migration_20260922_000000_encrypt_preview_enquiry_sink.down,
    name: '20260922_000000_encrypt_preview_enquiry_sink'
  },
  {
    up: migration_20261119_000000_owner_confirmed_branch_contact.up,
    down: migration_20261119_000000_owner_confirmed_branch_contact.down,
    name: '20261119_000000_owner_confirmed_branch_contact'
  },
  {
    up: migration_20261119_000100_branch_directions_url.up,
    down: migration_20261119_000100_branch_directions_url.down,
    name: '20261119_000100_branch_directions_url'
  },
  {
    up: migration_20261121_000000_open_group_status.up,
    down: migration_20261121_000000_open_group_status.down,
    name: '20261121_000000_open_group_status'
  },
  {
    up: migration_20261121_120000_media_object_key.up,
    down: migration_20261121_120000_media_object_key.down,
    name: '20261121_120000_media_object_key'
  },
  {
    up: migration_20261127_000000_chit_sanction_switch.up,
    down: migration_20261127_000000_chit_sanction_switch.down,
    name: '20261127_000000_chit_sanction_switch'
  },
];
