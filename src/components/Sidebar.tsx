'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navItems = [
  {
    href: '/dashboard',
    label: 'Dashboard',
    icon: (
      <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/>
        <rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>
      </svg>
    ),
  },
  {
    href: '/users/add',
    label: 'Add User',
    icon: (
      <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
        <circle cx="9" cy="7" r="4"/>
        <line x1="19" y1="8" x2="19" y2="14"/>
        <line x1="22" y1="11" x2="16" y2="11"/>
      </svg>
    ),
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-60 bg-[#111118] border-r border-white/[0.07] flex flex-col fixed top-0 left-0 bottom-0 z-50">
      {/* Logo */}
      <div className="px-6 pt-7 pb-5 border-b border-white/[0.07]">
        <div className="w-9 h-9 bg-[#6c63ff] rounded-[10px] flex items-center justify-center mb-3"
             style={{ boxShadow: '0 0 20px rgba(108,99,255,0.35)' }}>
          <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
            <circle cx="9" cy="7" r="4"/>
            <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
            <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
          </svg>
        </div>
        <h1 className="font-display font-bold text-[1.05rem] text-[#f0f0f8] tracking-tight leading-tight">UserForge</h1>
        <p className="text-[0.68rem] text-[#55556a] mt-0.5 uppercase tracking-widest font-medium">Management System</p>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 pt-4">
        <p className="text-[0.66rem] font-semibold uppercase tracking-[0.1em] text-[#55556a] px-3 mb-2">Navigation</p>
        {navItems.map((item) => {
          const isActive = pathname === item.href || (item.href === '/dashboard' && pathname === '/');
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-2.5 px-3 py-2.5 rounded-[10px] text-[0.88rem] font-medium mb-0.5 transition-all duration-200
                ${isActive
                  ? 'bg-[rgba(108,99,255,0.18)] text-[#8078ff] border border-[rgba(108,99,255,0.25)]'
                  : 'text-[#8888aa] hover:bg-[#1a1a25] hover:text-[#f0f0f8]'
                }`}
            >
              {item.icon}
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="px-6 py-4 border-t border-white/[0.07]">
        <p className="text-[0.66rem] text-[#55556a] uppercase tracking-widest mb-1.5">Stack</p>
        <p className="text-[0.73rem] text-[#8888aa] leading-5">
          Next.js 14 · TypeScript<br />
          Prisma ORM · PostgreSQL<br />
          Tailwind CSS
        </p>
      </div>
    </aside>
  );
}
