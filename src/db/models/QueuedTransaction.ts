import { Model } from '@nozbe/watermelondb';
import { field, date, readonly } from '@nozbe/watermelondb/decorators';

export type TxStatus = 'queued' | 'syncing' | 'confirmed' | 'failed';

export class QueuedTransaction extends Model {
  static table = 'queued_transactions';

  @field('destination') destination!: string;
  @field('amount') amount!: string;
  @field('asset_code') assetCode!: string;
  @field('memo') memo?: string;
  @field('status') status!: TxStatus;
  @field('sequence_number') sequenceNumber!: string;
  @field('signed_xdr') signedXdr!: string;
  @readonly @date('created_at') createdAt!: Date;
  @date('submitted_at') submittedAt?: Date;
  @field('error_message') errorMessage?: string;
}
