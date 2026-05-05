import { appSchema, tableSchema } from '@nozbe/watermelondb';

// Schema defines all local SQLite tables for QueuePay
export const schema = appSchema({
  version: 1,
  tables: [
    tableSchema({
      name: 'queued_transactions',
      columns: [
        { name: 'destination', type: 'string' },
        { name: 'amount', type: 'string' },
        { name: 'asset_code', type: 'string' },
        { name: 'memo', type: 'string', isOptional: true },
        { name: 'status', type: 'string' }, // queued | syncing | confirmed | failed
        { name: 'sequence_number', type: 'string' },
        { name: 'signed_xdr', type: 'string' },
        { name: 'created_at', type: 'number' },
        { name: 'submitted_at', type: 'number', isOptional: true },
        { name: 'error_message', type: 'string', isOptional: true },
      ],
    }),
    tableSchema({
      name: 'contacts',
      columns: [
        { name: 'name', type: 'string' },
        { name: 'stellar_address', type: 'string' },
        { name: 'memo_default', type: 'string', isOptional: true },
      ],
    }),
    tableSchema({
      name: 'rate_snapshots',
      columns: [
        { name: 'base_asset', type: 'string' },
        { name: 'quote_currency', type: 'string' },
        { name: 'rate', type: 'number' },
        { name: 'fetched_at', type: 'number' },
      ],
    }),
  ],
});
