"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Enseigne } from "./Enseigne";
import { navigation } from "@/services/config";

export function BandeauNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-[color:var(--color-panel-line)] bg-[rgba(5,8,15,0.82)] backdrop-blur">
      <div className="bay flex h-14 items-center justify-between">
        <Link href="/" aria-label="TopCoteGuide accueil">
          <Enseigne className="h-8 w-auto" />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {navigation.map((n) => {
            const active = pathname === n.href;
            return (
              <Link
                key={n.href}
                href={n.href}
                className={`chip px-3 py-1.5 text-[13px] font-medium transition ${
                  active ? "border-turf-400 text-turf-300" : "text-dim hover:text-screen"
                }`}
              >
                {n.label}
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Menu"
          aria-expanded={open}
          className="chip flex h-9 w-9 items-center justify-center text-turf-300 lg:hidden"
        >
          <span className="relative flex h-3.5 w-5 flex-col justify-between">
            <span className={`h-0.5 w-full bg-current transition ${open ? "translate-y-[6px] rotate-45" : ""}`} />
            <span className={`h-0.5 w-full bg-current transition ${open ? "opacity-0" : ""}`} />
            <span className={`h-0.5 w-full bg-current transition ${open ? "-translate-y-[6px] -rotate-45" : ""}`} />
          </span>
        </button>
      </div>

      {open && (
        <nav className="bay grid gap-1 border-t border-[color:var(--color-panel-line)] py-3 lg:hidden">
          {navigation.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              className={`chip px-3 py-3 text-sm font-medium ${
                pathname === n.href ? "border-turf-400 text-turf-300" : "text-dim"
              }`}
            >
              {n.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
