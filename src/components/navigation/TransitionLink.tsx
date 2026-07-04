'use client';

import Link, { type LinkProps } from 'next/link';
import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from 'react';
import { usePageTransition } from '@/components/navigation/PageTransition';

type TransitionLinkProps = LinkProps
  & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkProps | 'href'>
  & {
    children: ReactNode;
  };

function hrefToString(href: LinkProps['href']) {
  return typeof href === 'string' ? href : href.toString();
}

function isModifiedEvent(event: MouseEvent<HTMLAnchorElement>) {
  return event.metaKey || event.altKey || event.ctrlKey || event.shiftKey || event.button !== 0;
}

export default function TransitionLink({
  href,
  onClick,
  target,
  children,
  ...props
}: TransitionLinkProps) {
  const { navigate } = usePageTransition();

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (event.defaultPrevented || isModifiedEvent(event) || target === '_blank') return;

    const rawHref = hrefToString(href);
    if (
      rawHref.startsWith('http')
      || rawHref.startsWith('mailto:')
      || rawHref.startsWith('tel:')
      || rawHref.startsWith('#')
    ) {
      return;
    }

    const nextUrl = new URL(rawHref, window.location.origin);
    const nextPath = `${nextUrl.pathname}${nextUrl.search}`;
    const currentPath = `${window.location.pathname}${window.location.search}`;
    if (nextPath === currentPath) return;

    event.preventDefault();
    navigate(`${nextUrl.pathname}${nextUrl.search}${nextUrl.hash}`);
  };

  return (
    <Link href={href} target={target} onClick={handleClick} {...props}>
      {children}
    </Link>
  );
}
