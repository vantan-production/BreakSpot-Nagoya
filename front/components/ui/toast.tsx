"use client";

import { useEffect, useState } from "react";

const TOAST_EVENT = "breakspot:toast";
const VISIBLE_MS = 2500;

export function showToast(message: string) {
  window.dispatchEvent(new CustomEvent<string>(TOAST_EVENT, { detail: message }));
}

// 画面下のメニュー（TabBar）のすぐ上に出す通知。layout.tsx に 1 つだけ置く
export function Toaster() {
  const [toast, setToast] = useState<{ id: number; message: string } | null>(
    null
  );

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    let id = 0;
    const handleToast = (event: Event) => {
      clearTimeout(timer);
      id += 1;
      setToast({ id, message: (event as CustomEvent<string>).detail });
      timer = setTimeout(() => setToast(null), VISIBLE_MS);
    };
    window.addEventListener(TOAST_EVENT, handleToast);
    return () => {
      clearTimeout(timer);
      window.removeEventListener(TOAST_EVENT, handleToast);
    };
  }, []);

  return (
    <div role="status" className="app-toast">
      {toast && (
        <p key={toast.id} className="app-toast-body p">
          <svg
            width="14"
            height="18"
            viewBox="0 0 21 26"
            fill="var(--color-orange)"
            aria-hidden="true"
          >
            <path d="M19.67 25 10.33 18.33 1 25V3.67A2.67 2.67 0 0 1 3.67 1H17a2.67 2.67 0 0 1 2.67 2.67V25Z" />
          </svg>
          {toast.message}
        </p>
      )}
    </div>
  );
}
