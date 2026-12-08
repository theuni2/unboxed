"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { NAV_ITEMS } from "@/data/unboxed";

export function Navbar() {
  const pathname = usePathname();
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

  // Scrollspy on homepage sections
  useEffect(() => {
    const menu = menuRef.current;
    if (!menu || pathname !== "/") return;

    const hashLinks = Array.from(menu.querySelectorAll<HTMLAnchorElement>('a[href*="#"]'));
    const pairs = hashLinks
      .map((link) => {
        const href = link.getAttribute("href") || "";
        const hashIndex = href.indexOf("#");
        const hash = hashIndex >= 0 ? href.slice(hashIndex) : "";
        const section = hash ? document.querySelector<HTMLElement>(hash) : null;
        return section ? { link, section, hash } : null;
      })
      .filter((item): item is { link: HTMLAnchorElement; section: HTMLElement; hash: string } =>
        Boolean(item)
      );

    if (!pairs.length) return;

    if (CSS.supports("scroll-target-group: auto")) {
      const syncAriaCurrent = () => {
        const currentLink = menu.querySelector("a:target-current");
        pairs.forEach(({ link }) => {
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
          pairs.forEach(({ link, hash }) => {
            const isActive = hash === `#${id}`;
            link.classList.toggle("target-current", isActive);
            link.setAttribute("aria-current", isActive ? "true" : "false");
          });
        }
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );
    pairs.forEach(({ section }) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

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
        <Link className="site-logo" href="/" aria-label="UNBOXED home">
          <span className="logo-mark" aria-hidden="true">
            <Image
              src="/images/unboxed-logo.jpg"
              alt=""
              width={40}
              height={40}
              className="logo-badge-img"
              priority
            />
          </span>
          <span className="logo-wordmark">UNBOXED</span>
        </Link>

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
            {NAV_ITEMS.map((item) => {
              const isBlogRoute = item.href === "/blog" && pathname.startsWith("/blog");
              const resolvedHref =
                pathname === "/" && item.href.startsWith("/#")
                  ? item.href.slice(1)
                  : item.href;

              return (
                <li key={item.href}>
                  <Link
                    href={resolvedHref}
                    className={isBlogRoute ? "target-current" : undefined}
                    aria-current={isBlogRoute ? "page" : undefined}
                    onClick={hideMobilePopover}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
