"use client";

import { useEffect, useId, useRef, useState } from "react";
import { NAV_ITEMS } from "@/data/unboxed";

interface NavbarProps {
  onOpenInvolved: () => void;
}

export function Navbar({ onOpenInvolved }: NavbarProps) {
  const headerRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLUListElement>(null);
  const menuId = useId();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const header = headerRef.current;
    const inner = innerRef.current;
    const menu = menuRef.current;
    if (!header || !inner || !menu) return;

    const isMenuOpen = () =>
      menu.matches(":popover-open") || menu.classList.contains(":popover-open");

    const updateLayout = () => {
      const wasOpen = isMenuOpen();
      header.classList.add("is-measuring");
      header.classList.add("is-wide");
      menu.removeAttribute("popover");

      const fitsInline = inner.scrollWidth <= inner.clientWidth;

      if (fitsInline) {
        header.classList.add("is-wide");
        menu.removeAttribute("popover");
        setMenuOpen(false);
      } else {
        header.classList.remove("is-wide");
        menu.setAttribute("popover", "auto");
        if (wasOpen && typeof menu.showPopover === "function") {
          try {
            menu.showPopover();
          } catch {
            // Ignore if already open
          }
        }
      }

      requestAnimationFrame(() => {
        header.classList.remove("is-measuring");
      });
    };

    let lastWidth = header.clientWidth;
    const ro = new ResizeObserver(() => {
      const currentWidth = header.clientWidth;
      const isCurrentlyWide = header.classList.contains("is-wide");
      if (isCurrentlyWide || currentWidth > lastWidth) {
        updateLayout();
      }
      lastWidth = currentWidth;
    });

    ro.observe(header);
    ro.observe(menu);
    updateLayout();

    const onToggle = (event: Event) => {
      const toggleEvent = event as ToggleEvent;
      setMenuOpen(toggleEvent.newState === "open");
    };
    menu.addEventListener("toggle", onToggle);

    return () => {
      ro.disconnect();
      menu.removeEventListener("toggle", onToggle);
    };
  }, []);

  // Scrollspy (scroll-target-group + IntersectionObserver fallback)
  useEffect(() => {
    const menu = menuRef.current;
    if (!menu) return;
    const navLinks = Array.from(menu.querySelectorAll<HTMLAnchorElement>('a[href^="#"]'));
    const sections = navLinks
      .map((link) => {
        const href = link.getAttribute("href");
        return href ? document.querySelector<HTMLElement>(href) : null;
      })
      .filter((el): el is HTMLElement => Boolean(el));

    if (!navLinks.length || !sections.length) return;

    if (CSS.supports("scroll-target-group: auto")) {
      const syncAriaCurrent = () => {
        const currentLink = menu.querySelector("a:target-current");
        navLinks.forEach((link) => {
          link.setAttribute("aria-current", link === currentLink ? "true" : "false");
        });
      };
      syncAriaCurrent();
      document.addEventListener("scrollend", syncAriaCurrent);
      return () => document.removeEventListener("scrollend", syncAriaCurrent);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            const isActive = link.getAttribute("href") === `#${id}`;
            link.classList.toggle("target-current", isActive);
            link.setAttribute("aria-current", isActive ? "true" : "false");
          });
        }
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const hideMobilePopover = () => {
    const header = headerRef.current;
    const menu = menuRef.current;
    if (header && menu && !header.classList.contains("is-wide") && typeof menu.hidePopover === "function") {
      try {
        menu.hidePopover();
      } catch {
        // Ignore if not open
      }
    }
  };

  return (
    <header ref={headerRef} className="site-header" id="site-header">
      <div ref={innerRef} className="header-inner">
        <a className="site-logo" href="#top" aria-label="UNBOXED home">
          <span className="logo-mark" aria-hidden="true">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
              <path
                d="M5 10V23H18"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M5 10L11 5H23V17"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="3 2.5"
              />
              <path
                d="M13 15L23 5M23 5H17M23 5V11"
                stroke="#D95D39"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span className="logo-wordmark">UNBOXED</span>
        </a>

        <nav className="site-nav" aria-label="Primary">
          <button
            className="menu-button"
            type="button"
            aria-controls={menuId}
            aria-expanded={menuOpen}
            {...({ popovertarget: menuId, popovertargetaction: "toggle" } as Record<string, string>)}
          >
            <svg className="menu-icon" width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path
                d="M3 5.5H17M3 10H17M3 14.5H13"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
            <span>Menu</span>
          </button>

          <ul
            ref={menuRef}
            id={menuId}
            className="site-menu"
            {...({ popover: "auto" } as Record<string, string>)}
          >
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a href={item.href} onClick={hideMobilePopover}>
                  {item.label}
                </a>
              </li>
            ))}
            <li className="menu-cta-item">
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => {
                  hideMobilePopover();
                  onOpenInvolved();
                }}
              >
                Get involved
              </button>
            </li>
          </ul>
        </nav>

        <div className="header-actions">
          <button type="button" className="btn btn-primary btn-sm" onClick={onOpenInvolved}>
            Get involved
          </button>
        </div>
      </div>
    </header>
  );
}
