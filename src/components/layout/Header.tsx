'use client';

import TransitionLink from '@/components/navigation/TransitionLink';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import LocaleSwitch from '@/components/layout/LocaleSwitch';
import type { Locale } from '@/content';

const labels = {
  tr: {
    solutions: 'Çözümler',
    products: 'Ürünler',
    sectors: 'Sektörler',
    corporate: 'Kurumsal',
    contact: 'İletişim',
    cta: 'Projenizi Konuşalım',
    menu: 'Menü',
    closeMenu: 'Menüyü kapat',
    nav: 'Ana navigasyon',
    mobileNav: 'Mobil navigasyon',
  },
  en: {
    solutions: 'Solutions',
    products: 'Products',
    sectors: 'Sectors',
    corporate: 'Corporate',
    contact: 'Contact',
    cta: 'Discuss Your Project',
    menu: 'Menu',
    closeMenu: 'Close menu',
    nav: 'Main navigation',
    mobileNav: 'Mobile navigation',
  },
} as const;

function getNavItems(locale: Locale) {
  const t = labels[locale];
  return [
    [t.solutions, `/${locale}/cozumler`],
    [t.products, `/${locale}/urunler`],
    [t.sectors, `/${locale}/sektorler`],
    [t.corporate, `/${locale}/kurumsal`],
    [t.contact, `/${locale}/iletisim`],
  ] as const;
}

export default function Header({ brand, locale }: { brand: string; locale: Locale }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const previousPathname = useRef(pathname);
  const trigger = useRef<HTMLButtonElement>(null);
  const t = labels[locale];
  const navItems = getNavItems(locale);
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  useEffect(() => {
    if (previousPathname.current !== pathname) {
      previousPathname.current = pathname;
      setOpen(false);
    }
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        trigger.current?.focus();
      }
    };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [open]);

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <TransitionLink className="brand" href={`/${locale}`}>{brand.toUpperCase()}</TransitionLink>
        <nav className="nav desktop-nav" aria-label={t.nav}>
          {navItems.map(([label, href]) => (
            <TransitionLink aria-current={isActive(href) ? 'page' : undefined} href={href} key={href}>
              {label}
            </TransitionLink>
          ))}
          <TransitionLink className="button" href={`/${locale}/iletisim?intent=project`}>{t.cta}</TransitionLink>
          <LocaleSwitch locale={locale} />
        </nav>
        <button
          ref={trigger}
          type="button"
          aria-label={open ? t.closeMenu : t.menu}
          aria-expanded={open}
          className="mobile-menu-trigger"
          onClick={() => setOpen(value => !value)}
        >
          {t.menu}
        </button>
      </div>
      {open ? (
        <nav className="mobile-menu" aria-label={t.mobileNav}>
          {navItems.map(([label, href], index) => (
            <TransitionLink className="mobile-menu-link" href={href} key={href} style={{ transitionDelay: `${index * 35}ms` }}>
              <span>{label}</span>
              <span aria-hidden="true">→</span>
            </TransitionLink>
          ))}
          <TransitionLink className="mobile-menu-link mobile-menu-cta" href={`/${locale}/iletisim?intent=project`}>
            <span>{t.cta}</span>
            <span aria-hidden="true">→</span>
          </TransitionLink>
          <LocaleSwitch locale={locale} />
        </nav>
      ) : null}
    </header>
  );
}
