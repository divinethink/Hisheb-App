import { registerSW } from 'virtual:pwa-register';
import { setPendingUpdate } from './updateStore';

// নতুন ভার্সন এলে নিজে থেকে reload হয় না — "Update" বাটন দেখায় (common/UpdatePrompt)।
// অ্যাপে ফিরে এলে (recent থেকে) নতুন ভার্সন আছে কিনা আবার দেখা হয়, নইলে পুরনো পেজই চলতে থাকে।
export function registerPwa(): void {
  const updateSW = registerSW({
    onNeedRefresh() {
      setPendingUpdate(() => {
        // workbox কিছু ক্ষেত্রে নিজে reload করে না (প্রথমবার install-হওয়া সেশন) — তাই নিজেও শোনা
        navigator.serviceWorker.addEventListener('controllerchange', () => window.location.reload(), { once: true });
        void updateSW(true);
      });
    },
    onRegisteredSW(_url, registration) {
      if (!registration) return;
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState !== 'visible' || !navigator.onLine) return;
        registration.update().catch(() => {}); // নেট সমস্যা — পরের বার আবার
      });
    },
  });
}
