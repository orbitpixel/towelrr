import type { ReactNode } from 'react';
import { NavLink, Link } from 'react-router-dom';

export function Layout({ children }: { children: ReactNode }) {
  return <>
    <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:bg-white focus:p-3">Skip to content</a>
    <header className="border-b border-forest/15">
      <nav aria-label="Main navigation" className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-5 px-6 py-6">
        <Link to="/" className="text-4xl font-extrabold tracking-tighter">towelrr.</Link>
        <div className="flex flex-wrap gap-5 text-sm"><NavLink to="/collection">Collection</NavLink><NavLink to="/about">Our story</NavLink></div>
      </nav>
    </header>
    <main id="main" tabIndex={-1}>{children}</main>
    <footer className="mx-auto max-w-6xl px-6 py-8 text-sm">© {new Date().getFullYear()} towelrr. Collection illustrations are conceptual.</footer>
  </>;
}
