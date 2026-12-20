'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { NAV } from '../../lib/site';
import styles from './Navbar.module.css';

/**
 * Site header. Logo left, links, and a solid "Book a programme" button
 * that stays visible while the page scrolls.
 *
 * Accessibility:
 * - Theatre dropdown is a real <button>: opens on click, Enter or Space,
 *   closes on Escape, outside click or focus leaving the menu.
 * - The mobile drawer uses the `hidden` attribute when closed, so its
 *   links are out of the tab order and the accessibility tree.
 */
export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const toggleRef = useRef(null);
  const menuButtonRef = useRef(null);

  // Close everything when the route changes (adjust state during render,
  // as React recommends, so there is no extra render pass).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMenuOpen(false);
    setDropdownOpen(false);
  }

  // Escape closes the dropdown and the drawer.
  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      if (dropdownOpen) {
        setDropdownOpen(false);
        toggleRef.current?.focus();
      }
      if (menuOpen) {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [dropdownOpen, menuOpen]);

  // Outside click closes the dropdown.
  useEffect(() => {
    if (!dropdownOpen) return undefined;
    const onClick = (e) => {
      if (!dropdownRef.current?.contains(e.target)) setDropdownOpen(false);
    };
    document.addEventListener('pointerdown', onClick);
    return () => document.removeEventListener('pointerdown', onClick);
  }, [dropdownOpen]);

  const isActive = (href) =>
    href && (pathname === href || pathname.startsWith(`${href}/`));

  const theatreActive = NAV.find((n) => n.children)?.children.some((c) =>
    isActive(c.href)
  );

  return (
    <header className={styles.nav}>
      <div className={`container ${styles.inner}`}>
        <Link href="/" className={styles.logo} aria-label="Learn 2 Live Legacy, home">
          <Image
            src="/learn2live-logo.jpg"
            alt=""
            width={44}
            height={44}
            className={styles.logoImg}
            priority
          />
          <span className={styles.logoText}>Learn 2 Live Legacy</span>
        </Link>

        <nav aria-label="Main" className={styles.desktopNav}>
          <ul className={styles.links}>
            {NAV.map((item) =>
              item.children ? (
                <li
                  key={item.label}
                  className={styles.dropdownParent}
                  ref={dropdownRef}
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget)) {
                      setDropdownOpen(false);
                    }
                  }}
                >
                  <button
                    ref={toggleRef}
                    type="button"
                    className={`${styles.link} ${theatreActive ? styles.active : ''}`}
                    aria-expanded={dropdownOpen}
                    aria-controls="theatre-menu"
                    onClick={() => setDropdownOpen((o) => !o)}
                  >
                    {item.label}
                    <svg
                      className={`${styles.chevron} ${dropdownOpen ? styles.chevronOpen : ''}`}
                      width="12"
                      height="12"
                      viewBox="0 0 12 12"
                      aria-hidden="true"
                    >
                      <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" />
                    </svg>
                  </button>
                  <ul id="theatre-menu" className={styles.dropdown} hidden={!dropdownOpen}>
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <Link
                          href={child.href}
                          className={styles.dropdownLink}
                          aria-current={isActive(child.href) ? 'page' : undefined}
                        >
                          <span>{child.label}</span>
                          <span className={styles.dropdownNote}>{child.note}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              ) : (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`${styles.link} ${isActive(item.href) ? styles.active : ''}`}
                    aria-current={isActive(item.href) ? 'page' : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              )
            )}
          </ul>
        </nav>

        <Link href="/book" className={`btn-primary ${styles.cta}`} aria-label="Book a programme">
          <span className={styles.ctaLong} aria-hidden="true">Book a programme</span>
          <span className={styles.ctaShort} aria-hidden="true">Book</span>
        </Link>

        <button
          ref={menuButtonRef}
          type="button"
          className={styles.hamburger}
          onClick={() => setMenuOpen((o) => !o)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          <span className="sr-only">{menuOpen ? 'Close menu' : 'Open menu'}</span>
          <span className={`${styles.bars} ${menuOpen ? styles.barsOpen : ''}`} aria-hidden="true">
            <span /><span /><span />
          </span>
        </button>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Main"
        className={styles.drawer}
        hidden={!menuOpen}
      >
        <ul className="container">
          {NAV.map((item) =>
            item.children ? (
              <li key={item.label} className={styles.drawerGroup}>
                <span className={styles.drawerGroupLabel}>{item.label}</span>
                <ul>
                  {item.children.map((child) => (
                    <li key={child.href}>
                      <Link
                        href={child.href}
                        className={`${styles.drawerLink} ${styles.drawerChild}`}
                        aria-current={isActive(child.href) ? 'page' : undefined}
                      >
                        {child.label}
                        <span className={styles.dropdownNote}>{child.note}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            ) : (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={styles.drawerLink}
                  aria-current={isActive(item.href) ? 'page' : undefined}
                >
                  {item.label}
                </Link>
              </li>
            )
          )}
        </ul>
      </nav>
    </header>
  );
}
