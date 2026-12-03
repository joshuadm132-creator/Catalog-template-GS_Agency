// components/floating-contact.tsx
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { business } from "@/config/business";
import { useBasket } from "@/components/basket-provider";

export default function FloatingContact() {
  const [open, setOpen] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  const pathname = usePathname();
  const { count, hydrated } = useBasket();

  const showCount = hydrated && count > 0;
  const onBasketPage = pathname === "/basket";

  useEffect(() => {
    if (sessionStorage.getItem("fab-dismissed") === "1") setDismissed(true);
  }, []);

  const dismiss = () => {
    setDismissed(true);
    sessionStorage.setItem("fab-dismissed", "1");
  };

  if (dismissed) return null;

  const whatsappHref = `https://wa.me/${business.contact.whatsapp?.replace(/\D/g, "")}`;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {/* Mini menu */}
      <div
        className={`flex flex-col items-end gap-2 transition-all duration-200 ${
          open
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-2 pointer-events-none"
        }`}
      >
        {!onBasketPage && (
          <Link
            href="/basket"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2 rounded-full bg-background border border-border px-4 py-2 shadow-lg text-sm font-medium text-text hover:bg-muted transition"
          >
            <BasketIcon className="h-4 w-4" />
            <span>View Basket</span>
            {showCount && (
              <span className="min-w-5 h-5 px-1.5 rounded-full bg-primary text-text-inverse text-xs font-bold flex items-center justify-center">
                {count}
              </span>
            )}
          </Link>
        )}

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setOpen(false)}
          className="flex items-center gap-2 rounded-full bg-background border border-border px-4 py-2 shadow-lg text-sm font-medium text-text hover:bg-muted transition"
        >
          <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
          Chat on WhatsApp
        </a>
      </div>

      {/* FAB + dismiss */}
      <div className="relative">
        <button
          type="button"
          aria-label={open ? "Close contact menu" : "Open contact menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="relative flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg hover:opacity-90 transition"
        >
          <span className={`transition-transform duration-200 ${open ? "rotate-45" : ""}`}>
            <PlusIcon className="h-6 w-6" />
          </span>

          {/* Count badge on FAB — visible while closed */}
          {!open && showCount && (
            <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1.5 rounded-full bg-accent text-text-inverse text-xs font-bold flex items-center justify-center">
              {count}
            </span>
          )}
        </button>

        {/* Dismiss — only when closed */}
        {!open && (
          <button
            type="button"
            aria-label="Hide contact button"
            onClick={dismiss}
            className="absolute -top-1 -left-1 flex h-5 w-5 items-center justify-center rounded-full bg-background border border-border text-text-muted text-xs shadow hover:text-text"
          >
            ✕
          </button>
        )}
      </div>
    </div>
  );
}

/* ---------- Icons ---------- */

function PlusIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className={className} aria-hidden="true">
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

function BasketIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <circle cx="9" cy="21" r="1" />
      <circle cx="20" cy="21" r="1" />
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
    </svg>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M16.004 3C9.383 3 4 8.383 4 15.004c0 2.11.55 4.09 1.51 5.81L4 29l8.37-2.19a11.94 11.94 0 0 0 5.63 1.43h.01C24.62 28.24 30 22.86 30 16.24 30 9.62 24.62 3 16.004 3zm0 22.9h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.74.98 1-3.65-.24-.38a9.9 9.9 0 0 1-1.52-5.27c0-5.48 4.46-9.94 9.95-9.94 2.66 0 5.15 1.04 7.03 2.92a9.87 9.87 0 0 1 2.91 7.03c0 5.49-4.46 9.94-9.94 9.94zm5.45-7.44c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.21-.24-.58-.49-.5-.67-.51l-.57-.01c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.06 2.88 1.21 3.08.15.2 2.09 3.2 5.07 4.49.71.31 1.26.49 1.69.63.71.23 1.36.19 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35z" />
    </svg>
  );
}