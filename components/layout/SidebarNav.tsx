"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { navIconForHref } from "@/components/layout/nav-icons";
import {
  navItemIsActive,
  SECONDARY_NAV,
  TOOL_NAV,
  type NavItem,
} from "@/lib/nav-config";

function renderLinks(items: NavItem[], pathname: string) {
  return items.map((item) => {
    const active = navItemIsActive(pathname, item.href);
    return (
      <Link
        key={item.href}
        href={item.href}
        title={item.title}
        className={active ? "dh-nav-link dh-nav-link-active" : "dh-nav-link"}
      >
        <span className="dh-nav-emoji">{navIconForHref(item.href)}</span>
        <span className="dh-nav-text">{item.short}</span>
      </Link>
    );
  });
}

export function SidebarNav() {
  const pathname = usePathname() ?? "/";
  const railRef = useRef<HTMLElement>(null);
  const indicatorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const rail = railRef.current;
    const indicator = indicatorRef.current;
    if (!rail || !indicator) return;

    const position = () => {
      const active = rail.querySelector<HTMLElement>(".dh-nav-link-active");
      if (!active) return;
      const top = active.offsetTop + (active.offsetHeight - 20) / 2;
      indicator.style.top = `${top}px`;
    };

    position();
    window.addEventListener("resize", position);
    return () => window.removeEventListener("resize", position);
  }, [pathname]);

  return (
    <aside
      ref={railRef}
      className="dh-sidebar"
      aria-label="Tool navigation"
    >
      <div ref={indicatorRef} className="dh-nav-indicator" aria-hidden />
      <div className="dh-sidebar-inner">
        {renderLinks(TOOL_NAV, pathname)}
        <div className="dh-nav-divider" />
        {renderLinks(SECONDARY_NAV, pathname)}
      </div>
    </aside>
  );
}
