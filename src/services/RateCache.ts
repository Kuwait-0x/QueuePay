import { Database } from '@nozbe/watermelondb';
import { RateSnapshot } from '@db/models/RateSnapshot';
import { HorizonClient } from './HorizonClient';

const DEFAULT_TTL_HOURS = Number(process.env.RATE_CACHE_TTL_HOURS ?? 24);

// Caches exchange rates in SQLite so they're available offline.
export class RateCache {
  constructor(
    private db: Database,
    private horizonClient: HorizonClient,
  ) {}

  // Return rate for baseAsset → quoteCurrency, refreshing if stale
  async getRate(baseAsset: string, quoteCurrency: string): Promise<number | null> {
    // 1. Query rate_snapshots for matching base/quote
    // 2. If found and age < TTL, return cached rate
    // 3. If stale or missing and online, fetch fresh rate via horizonClient.fetchRates()
    // 4. Persist new snapshot to SQLite
    // 5. If offline and no cache, return null
    throw new Error('TODO: implement getRate');
  }

  // Pre-warm cache for a set of currencies (call on app foreground when online)
  async prefetch(quoteCurrencies: string[]): Promise<void> {
    // Fetch rates for all currencies and upsert into rate_snapshots
    throw new Error('TODO: implement prefetch');
  }

  private isStale(snapshot: RateSnapshot): boolean {
    const ageMs = Date.now() - snapshot.fetchedAt.getTime();
    return ageMs > DEFAULT_TTL_HOURS * 60 * 60 * 1000;
  }
}
