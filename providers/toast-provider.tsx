"use client";

import { useEffect, useState } from "react";
import { Toaster } from "react-hot-toast";
import { ToastAnnouncer } from "./toast-announcer";

export const ToastProvider = () => {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, [])

  if (!isMounted) return null;

  // Colours come from the theme tokens so toasts follow light and dark.
  return (
    <>
      <ToastAnnouncer />
      {/* visual only: ToastAnnouncer speaks the messages */}
      <div aria-hidden="true">
        <Toaster
          position="top-center"
          containerStyle={{ top: 76 }}
          toastOptions={{
            duration: 2600,
            style: {
              background: "var(--raised)",
              color: "var(--ink)",
              border: "1px solid var(--line)",
              borderRadius: "12px",
              padding: "12px 18px",
              fontSize: "15px",
              fontWeight: 500,
              boxShadow: "var(--lift)",
            },
            success: { iconTheme: { primary: "var(--mint)", secondary: "var(--on-mint)" } },
            error: { iconTheme: { primary: "var(--destructive)", secondary: "var(--ground)" } },
          }}
        />
      </div>
    </>
  )
}
