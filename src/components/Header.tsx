'use client';

import Link from 'next/link';
import { UserMenu } from './UserMenu';

export const Header = () => {
  return (
    <header className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md sticky top-0 z-50 border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="text-2xl font-bold text-slate-900 dark:text-white">Coder's Companion</Link>
          </div>
          <div className="flex items-center">
            <nav className="hidden md:flex space-x-8">
              <Link href="/ide" className="text-base font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white">IDE</Link>
              <Link href="/about" className="text-base font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white">About</Link>
              <Link href="/contact" className="text-base font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white">Contact</Link>
            </nav>
            <div className="ml-8">
              <UserMenu />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};