'use client';
import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const SideMenu = () => {
  const pathname = usePathname();

  const menuItems = [
    { href: '/', label: 'Home' },
    { href: '/courses', label: 'Courses' },
    { href: '/fyp', label: 'FYP' },
    { href: '/discover', label: 'Discover' },
    { href: '/tools', label: 'Tools' },
    { href: '/socials', label: 'Socials' },
  ];

  return (
    <aside className="bg-slate-800 text-slate-50 w-64 h-full flex flex-col shadow-lg">
      <div className="p-6">
        <Link href="/" className="text-2xl font-bold text-white hover:text-indigo-400 transition-colors duration-200">
          EdBox
        </Link>
      </div>
      <nav className="flex-grow">
        <ul className="space-y-2 px-4">
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`flex items-center p-3 rounded-lg transition-all duration-200 ${isActive
                      ? 'bg-indigo-600 text-white shadow-md'
                      : 'text-slate-300 hover:bg-slate-700 hover:text-white'
                    }`}>
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
       <div className="p-4 border-t border-slate-700">
        <p className="text-xs text-slate-400 text-center">&copy; {new Date().getFullYear()} EdBox</p>
      </div>
    </aside>
  );
};

export default SideMenu;
