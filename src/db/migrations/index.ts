import { schemaMigrations } from '@nozbe/watermelondb/Schema/migrations';

// Add new migrations here as schema version increments
export const migrations = schemaMigrations({
  migrations: [
    // Example:
    // {
    //   toVersion: 2,
    //   steps: [addColumns({ table: 'queued_transactions', columns: [{ name: 'fee', type: 'string' }] })],
    // },
  ],
});
