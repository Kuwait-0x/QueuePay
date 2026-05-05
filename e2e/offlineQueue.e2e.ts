// Detox E2E: offline queue → sync flow
// Requires Android emulator or iOS simulator with Detox configured

describe('Offline queue and sync', () => {
  beforeAll(async () => {
    await device.launchApp({ newInstance: true });
  });

  beforeEach(async () => {
    await device.reloadReactNative();
  });

  it('queues a payment while offline and shows it in the queue screen', async () => {
    // TODO: disable network via device.setURLBlacklist or adb
    // Navigate to Send screen
    // Fill in destination, amount, tap "Queue Payment"
    // Navigate to Queue screen
    // Assert: payment appears with status "Queued"
  });

  it('submits queued payment when connectivity is restored', async () => {
    // TODO: queue a payment while offline (as above)
    // Re-enable network
    // Wait for sync (poll or wait for status badge to turn green)
    // Assert: payment status changes to "Confirmed"
  });

  it('shows offline banner when disconnected', async () => {
    // TODO: disable network
    // Assert: OfflineBanner is visible with correct text
    // Re-enable network
    // Assert: OfflineBanner disappears
  });
});
