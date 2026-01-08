"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

/**
 * Navbar Component - Final Polished Version
 * 
 * Features:
 * - Sticky positioning with blur backdrop
 * - Logo with retro glow
 * - Navigation links with hover effects
 * - CTA button with glow on hover
 * - Subtle neon border at bottom
 */
export default function Navbar() {
  const pathname = usePathname();

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 navbar-border bg-[rgba(11,14,20,0.9)] backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-3 group"
        >
          <Image
            src="/logo.jpg"
            alt="LaughTech Logo"
            width={48}
            height={48}
            className="rounded-lg"
            suppressHydrationWarning
          />
          <span className="font-heading text-xl font-bold text-text-main group-hover:text-glow-primary transition-all duration-300">
            LaughTech
          </span>
        </Link>

        {/* Navigation Links - Center */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`
                font-body text-sm font-medium transition-all duration-300
                ${pathname === link.href
                  ? "text-secondary text-glow-secondary"
                  : "text-text-muted hover:text-secondary"
                }
              `}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* CTA Button - Right */}
        <a
          href="#"
          className="
            bg-primary text-bg-main 
            px-5 py-2.5 
            rounded-lg 
            font-body font-semibold text-sm
            transition-all duration-300
            hover:shadow-[0_0_20px_rgba(244,196,48,0.4),0_0_40px_rgba(244,196,48,0.2)]
            hover:scale-105
          "
        >
          Join WhatsApp Community
        </a>
      </div>
    </nav>
  );
}
