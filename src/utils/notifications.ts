import { showNotification } from '@mantine/notifications';

export function showMarginCallNotification(marginLevel: number) {
  showNotification({
    title: '⚠️ Margin Call',
    message: `Your margin level is ${marginLevel.toFixed(
      2
    )}%. Close positions or add funds to avoid stop-out.`,
    color: 'yellow',
    autoClose: 8000,
  });
}

export function showStopOutNotification(closedCount: number) {
  showNotification({
    title: '⛔ Stop-Out Triggered',
    message: `Automatic stop-out closed ${closedCount} position(s) to restore margin. Check your account for details.`,
    color: 'red',
    autoClose: 10000,
  });
}

export function showKYCApprovedNotification() {
  showNotification({
    title: '✅ KYC Approved',
    message:
      'Your account has been approved. Virtual funds have been credited and trading is now enabled.',
    color: 'teal',
    autoClose: 7000,
  });
}
