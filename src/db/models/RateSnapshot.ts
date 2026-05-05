import { Model } from '@nozbe/watermelondb';
import { field, date } from '@nozbe/watermelondb/decorators';

export class RateSnapshot extends Model {
  static table = 'rate_snapshots';

  @field('base_asset') baseAsset!: string;
  @field('quote_currency') quoteCurrency!: string;
  @field('rate') rate!: number;
  @date('fetched_at') fetchedAt!: Date;
}
