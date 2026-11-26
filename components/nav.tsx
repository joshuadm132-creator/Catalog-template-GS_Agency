"use client";

import { useState } from "react";
import Link from "next/link";
import { business } from "@/config/business";
import Image from "next/image";
import BasketButton from "@/components/basket-button";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  // Build the wa.me link from a phone number (digits only, with country code)
  const whatsappHref = `https://wa.me/${business.contact.whatsapp?.replace(/\D/g, "")}`;

  return (
    <nav className="border-b border-border bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="py-2 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src={business.logoImage}
              alt={`${business.name} Logo`}
              width={40}
              height={40}
              className="h-10 w-auto object-contain"
              priority
            />
          </Link>

          <div className="hidden md:flex gap-6">
            {business.navigation.map((item) => (
              <Link
                key={item?.href}
                href={item?.href ?? "#"}
                className="text-text-muted hover:text-text transition"
              >
                {item?.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2">
            {/* Desktop WhatsApp CTA */}
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              className="hidden md:inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-text-muted hover:text-text transition"
            >
              <WhatsAppIcon className="h-5 w-5 text-[#25D366]" />
              <span>Chat on WhatsApp</span>
            </a>

            <BasketButton variant="header" />

            <button
              type="button"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              className="md:hidden text-2xl p-2 text-text"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? "✕" : "☰"}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="md:hidden flex flex-col gap-4 pb-5">
            {business.navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}

            <Link
              href="/basket"
              onClick={() => setMenuOpen(false)}
              className="text-text-muted hover:text-text transition"
            >
              Basket
            </Link> 
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-2 text-text-muted hover:text-text transition"
            >
              <WhatsAppIcon className="h-5 w-5 text-[#25D366]" />
              Chat on WhatsApp
            </a>
          </div>
        )}
      </div>
    </nav>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M16.004 3C9.383 3 4 8.383 4 15.004c0 2.11.55 4.09 1.51 5.81L4 29l8.37-2.19a11.94 11.94 0 0 0 5.63 1.43h.01C24.62 28.24 30 22.86 30 16.24 30 9.62 24.62 3 16.004 3zm0 22.9h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.74.98 1-3.65-.24-.38a9.9 9.9 0 0 1-1.52-5.27c0-5.48 4.46-9.94 9.95-9.94 2.66 0 5.15 1.04 7.03 2.92a9.87 9.87 0 0 1 2.91 7.03c0 5.49-4.46 9.94-9.94 9.94zm5.45-7.44c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.21-.24-.58-.49-.5-.67-.51l-.57-.01c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.06 2.88 1.21 3.08.15.2 2.09 3.2 5.07 4.49.71.31 1.26.49 1.69.63.71.23 1.36.19 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35z" />
    </svg>
  );
}