import { useState, useSyncExternalStore } from 'react';
import { hasDirtyForms } from '../../pwa/dirtyForms';
import { getPendingUpdate, subscribeUpdate } from '../../pwa/updateStore';

/** নতুন ভার্সন এলে নিচের বারের ওপরে ছোট ব্যানার; ট্যাপ করলে তবেই reload। */
export default function UpdatePrompt() {
  const apply = useSyncExternalStore(subscribeUpdate, getPendingUpdate);
  const [busy, setBusy] = useState(false);
  if (!apply) return null;
  return (
    <div role="status" className="fixed inset-x-4 bottom-20 z-30 mx-auto flex max-w-md items-center justify-between gap-3 rounded-2xl border border-muted/20 bg-canvas py-2 pl-4 pr-2 shadow-md">
      <span className="text-sm text-fg">নতুন ভার্সন এসেছে</span>
      <button
        type="button"
        disabled={busy}
        onClick={() => {
          if (hasDirtyForms()) return; // খোলা ফর্ম থাকলে reload নয়
          setBusy(true);
          apply();
        }}
        className="min-h-11 rounded-xl bg-primary px-4 text-sm font-medium text-canvas disabled:opacity-50"
      >
        আপডেট
      </button>
    </div>
  );
}
