"use client";

import clsx from "clsx";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

const navItems = {
  "/": {
    name: "home",
  },
  "/members": {
    name: "members",
  },
  "/events": {
    name: "events",
  },
  "/about": {
    name: "about",
  },
};

export function MorphicNavbar() {
  const [activePath, setActivePath] = useState("/");

  const isActiveLink = (path: string) => {
    if (path === "/") {
      return activePath === "/";
    }
    return activePath.startsWith(path);
  };

  return (
    <nav className="mx-auto max-w-3xl px-4 py-2">
      <div className="flex items-center justify-center">
        {/* Glassmorphic pill container */}
        <div
          style={{
            background: "rgba(255, 255, 255, 0.06)",
            backdropFilter: "blur(18px)",
            WebkitBackdropFilter: "blur(18px)",
            border: "1px solid rgba(255, 255, 255, 0.14)",
            boxShadow: "0 4px 24px rgba(0,0,0,0.35)",
          }}
          className="flex items-center gap-1 overflow-hidden rounded-2xl px-2 py-1.5"
        >
          {/* Nexocean Logo — compact */}
          <div className="mr-2 flex items-center px-1">
            <Image
              src="/community/logo.jpeg"
              alt="Nexocean"
              width={28}
              height={28}
              className="rounded-md object-contain"
              priority
            />
          </div>

          {/* Nav links */}
          {Object.entries(navItems).map(([path, { name }], index, array) => {
            const isActive = isActiveLink(path);

            return (
              <Link
                key={path}
                href="#"
                onClick={() => setActivePath(path)}
                style={
                  isActive
                    ? {
                      background: "rgba(255,255,255,0.15)",
                      color: "#ffffff",
                    }
                    : { color: "rgba(255,255,255,0.65)" }
                }
                className={clsx(
                  "rounded-xl px-4 py-1.5 text-sm font-medium transition-all duration-200",
                  "hover:bg-white/10 hover:text-white",
                  isActive && "font-semibold"
                )}
              >
                {name}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}

export default MorphicNavbar;
