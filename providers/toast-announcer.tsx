"use client";

import { useToasterStore } from "react-hot-toast";

// Toasts mount together with their own live region, which screen readers often miss.
// These two regions exist from the start and repeat the newest message of each kind.
export const ToastAnnouncer = () => {
  const { toasts } = useToasterStore();
  const newest = (error: boolean) => toasts.find((toast) => toast.visible && (toast.type === "error") === error);

  return (
    <div className="sr-only">
      {[false, true].map((error) => {
        const toast = newest(error);
        return (
          <div key={String(error)} aria-live={error ? "assertive" : "polite"}>
            {toast && typeof toast.message === "string" && <p key={toast.id}>{toast.message}</p>}
          </div>
        );
      })}
    </div>
  );
};
