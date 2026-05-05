import { Model } from '@nozbe/watermelondb';
import { field } from '@nozbe/watermelondb/decorators';

export class Contact extends Model {
  static table = 'contacts';

  @field('name') name!: string;
  @field('stellar_address') stellarAddress!: string;
  @field('memo_default') memoDefault?: string;
}
