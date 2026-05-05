import { QueueManager } from './QueueManager';
import { HorizonClient } from './HorizonClient';
import { SequenceManager } from './SequenceManager';

export class SyncEngine {
  private isSyncing = false;

  constructor(
    private queueManager: QueueManager,
    private horizonClient: HorizonClient,
    private sequenceManager: SequenceManager,
  ) {}

  // Called by background-fetch or netinfo 'connected' event
  async sync(): Promise<void> {
    if (this.isSyncing) return;
    this.isSyncing = true;
    try {
      // 1. Fetch current on-chain sequence number from Horizon
      // 2. Re-sequence queued transactions if drift detected (delegate to SequenceManager)
      // 3. Get FIFO queue from QueueManager
      // 4. For each tx in order:
      //    a. Mark status='syncing'
      //    b. Submit signed XDR to Horizon via HorizonClient
      //    c. On success: mark status='confirmed', fire push notification
      //    d. On failure: mark status='failed', store error, stop queue (sequence integrity)
    } finally {
      this.isSyncing = false;
    }
  }

  // Register background-fetch handler (called once at app start)
  registerBackgroundSync(): void {
    // Configure react-native-background-fetch to call this.sync()
    throw new Error('TODO: implement registerBackgroundSync');
  }
}
