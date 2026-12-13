import type { ReactNode } from 'react';
import { NavLink, Link } from 'react-router-dom';

export function Layout({ children }: { children: ReactNode }) {
  return <>
    <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-10 focus:bg-white focus:p-3">Skip to content</a>
    <header className="border-b border-neutral-200 bg-white">
      <nav aria-label="Main navigation" className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-5 sm:px-6 lg:px-8">
        <Link to="/" className="text-3xl font-bold tracking-tighter">towelrr.</Link>
        <div className="flex flex-wrap gap-5 text-sm font-medium">{[{to:'/',label:'Home'},{to:'/collection',label:'Collection'},{to:'/about',label:'Our story'}].map(item => <NavLink key={item.to} to={item.to} end={item.to==='/'} className={({isActive})=>isActive?'underline underline-offset-4':'text-neutral-600 hover:text-neutral-950'}>{item.label}</NavLink>)}</div>
      </nav>
    </header>
    <main id="main" tabIndex={-1}>{children}</main>
    <footer className="border-t border-neutral-200 bg-neutral-50"><div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-8 text-sm text-neutral-600 sm:px-6 lg:px-8"><span>© {new Date().getFullYear()} towelrr.</span><Link to="/about" className="hover:underline">Our story</Link></div></footer>
  </>;
}
