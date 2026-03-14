'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import UserTable from '@/components/UserTable';
import { User, PaginatedResponse } from '@/types';

const PAGE_SIZE = 8;

export default function DashboardPage() {
  const [data, setData] = useState<PaginatedResponse<User> | null>(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [page, setPage] = useState(1);

  useEffect(() => {
    const t = setTimeout(() => { setDebouncedSearch(search); setPage(1); }, 350);
    return () => clearTimeout(t);
  }, [search]);

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ search: debouncedSearch, role: roleFilter, page: String(page), pageSize: String(PAGE_SIZE) });
      const res = await fetch(`/api/users?${params}`);
      setData(await res.json());
    } catch { console.error('Fetch failed'); }
    finally { setLoading(false); }
  }, [debouncedSearch, roleFilter, page]);

  useEffect(() => { fetchUsers(); }, [fetchUsers]);

  const total      = data?.total ?? 0;
  const adminCount = data?.data.filter((u) => u.role === 'Admin').length ?? 0;
  const userCount  = data?.data.filter((u) => u.role === 'User').length ?? 0;

  return (
    <>
      {/* ── Page Header ── */}
      <div className="flex items-start justify-between gap-4 px-10 pt-8 pb-0">
        <div>
          <h1 className="font-display font-bold text-[1.75rem] tracking-tight text-[#f0f0f8] leading-tight">Dashboard</h1>
          <p className="text-[0.87rem] text-[#8888aa] mt-1">Manage your team members and their roles</p>
        </div>
        <Link href="/users/add"
          className="flex items-center gap-2 px-4 py-2.5 rounded-[10px] text-[0.875rem] font-semibold bg-[#6c63ff] text-white transition-all duration-150 hover:bg-[#8078ff] hover:-translate-y-px mt-1 whitespace-nowrap"
          style={{ boxShadow: '0 0 20px rgba(108,99,255,0.3)' }}>
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
          Add User
        </Link>
      </div>

      <div className="px-10 pt-6 pb-10 flex flex-col gap-6">

        {/* ── Stats ── */}
        <div className="grid grid-cols-3 gap-4">
          {[
            {
              label: 'Total Users', value: total,
              icon: (
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="#6c63ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                  <circle cx="9" cy="7" r="4"/>
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                  <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                </svg>
              ),
              iconBg: 'rgba(108,99,255,0.12)',
            },
            {
              label: 'Admins', value: adminCount,
              icon: (
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="#a78bfa" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                </svg>
              ),
              iconBg: 'rgba(167,139,250,0.12)',
            },
            {
              label: 'Regular Users', value: userCount,
              icon: (
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                  <circle cx="12" cy="7" r="4"/>
                </svg>
              ),
              iconBg: 'rgba(56,189,248,0.1)',
            },
          ].map((s) => (
            <div key={s.label}
              className="flex items-center gap-4 bg-[#111118] border border-white/[0.07] rounded-2xl px-6 py-5 hover:border-white/[0.14] transition-colors duration-150">
              <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                   style={{ background: s.iconBg }}>
                {s.icon}
              </div>
              <div>
                <p className="text-[0.72rem] font-semibold uppercase tracking-widest text-[#55556a] mb-1">{s.label}</p>
                <p className="font-display font-bold text-[1.75rem] tracking-tight text-[#f0f0f8] leading-none">
                  {loading ? '—' : s.value}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* ── Toolbar ── */}
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-2.5 flex-1">
            {/* Search */}
            <div className="relative flex-1 max-w-sm">
              <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#55556a] pointer-events-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by name or email…"
                className="w-full bg-[#111118] border border-white/[0.07] rounded-[10px] pl-9 pr-3 py-2.5 text-[0.87rem] text-[#f0f0f8] outline-none placeholder:text-[#55556a] focus:border-[#6c63ff] transition-colors duration-150"
                style={{ boxShadow: undefined }}
                onFocus={(e) => e.target.style.boxShadow = '0 0 0 3px rgba(108,99,255,0.2)'}
                onBlur={(e) => e.target.style.boxShadow = ''}
              />
            </div>
            {/* Role filter */}
            <select
              value={roleFilter}
              onChange={(e) => { setRoleFilter(e.target.value); setPage(1); }}
              className="bg-[#111118] border border-white/[0.07] rounded-[10px] px-3 py-2.5 text-[0.87rem] text-[#f0f0f8] outline-none cursor-pointer focus:border-[#6c63ff] transition-colors duration-150 appearance-none pr-8"
              style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%2355556a' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")", backgroundRepeat: 'no-repeat', backgroundPosition: 'right 10px center' }}
            >
              <option value="">All Roles</option>
              <option value="Admin">Admin</option>
              <option value="User">User</option>
            </select>
          </div>
          {!loading && data && (
            <span className="text-[0.8rem] text-[#55556a]">
              {data.total} result{data.total !== 1 ? 's' : ''}
            </span>
          )}
        </div>

        {/* ── Table ── */}
        <UserTable users={data?.data ?? []} onRefresh={fetchUsers} loading={loading} />

        {/* ── Pagination ── */}
        {data && data.totalPages > 1 && (
          <div className="flex items-center justify-between bg-[#111118] border border-white/[0.07] rounded-2xl px-5 py-3.5">
            <span className="text-[0.8rem] text-[#55556a]">
              Showing {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, data.total)} of {data.total}
            </span>
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="w-8 h-8 rounded-lg border border-white/[0.07] flex items-center justify-center text-[#8888aa] hover:bg-[#1a1a25] hover:text-[#f0f0f8] disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-150"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="15 18 9 12 15 6"/>
                </svg>
              </button>
              {Array.from({ length: data.totalPages }, (_, i) => i + 1).map((p) => (
                <button
                  key={p}
                  onClick={() => setPage(p)}
                  className={`w-8 h-8 rounded-lg text-[0.82rem] font-medium transition-all duration-150 ${
                    p === page
                      ? 'bg-[#6c63ff] text-white border border-[#6c63ff]'
                      : 'border border-white/[0.07] text-[#8888aa] hover:bg-[#1a1a25] hover:text-[#f0f0f8]'
                  }`}
                >
                  {p}
                </button>
              ))}
              <button
                onClick={() => setPage((p) => Math.min(data.totalPages, p + 1))}
                disabled={page === data.totalPages}
                className="w-8 h-8 rounded-lg border border-white/[0.07] flex items-center justify-center text-[#8888aa] hover:bg-[#1a1a25] hover:text-[#f0f0f8] disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-150"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="9 18 15 12 9 6"/>
                </svg>
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
