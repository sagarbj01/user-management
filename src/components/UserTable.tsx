'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { User } from '@/types';

interface UserTableProps {
  users: User[];
  onRefresh: () => void;
  loading: boolean;
}

function getInitials(name: string) {
  return name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2);
}

function formatDate(d: string) {
  return new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

/* ─── Skeleton row ─── */
function SkeletonRow() {
  return (
    <tr className="border-b border-white/[0.06]">
      <td className="px-5 py-3.5">
        <div className="flex items-center gap-3">
          <div className="skeleton w-8 h-8 rounded-full" />
          <div className="skeleton w-32 h-3.5" />
        </div>
      </td>
      <td className="px-5 py-3.5"><div className="skeleton w-44 h-3" /></td>
      <td className="px-5 py-3.5"><div className="skeleton w-14 h-5 rounded-full" /></td>
      <td className="px-5 py-3.5"><div className="skeleton w-24 h-3" /></td>
      <td className="px-5 py-3.5"><div className="skeleton w-16 h-7 rounded-lg" /></td>
    </tr>
  );
}

export default function UserTable({ users, onRefresh, loading }: UserTableProps) {
  const router = useRouter();
  const [deleteModal, setDeleteModal] = useState<User | null>(null);
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async () => {
    if (!deleteModal) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/users/${deleteModal.id}`, { method: 'DELETE' });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Delete failed');
      toast.success(`${deleteModal.name} removed successfully`);
      setDeleteModal(null);
      onRefresh();
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'Failed to delete user');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <>
      <div className="bg-[#111118] border border-white/[0.07] rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-[#1a1a25] border-b border-white/[0.07]">
                {['User', 'Email', 'Role', 'Created', 'Actions'].map((h) => (
                  <th key={h} className="px-5 py-3 text-left text-[0.7rem] font-semibold uppercase tracking-[0.08em] text-[#55556a] whitespace-nowrap">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading
                ? Array.from({ length: 5 }).map((_, i) => <SkeletonRow key={i} />)
                : users.length === 0
                ? (
                  <tr>
                    <td colSpan={5} className="py-16 text-center">
                      <div className="flex flex-col items-center gap-3 text-[#55556a]">
                        <svg className="w-12 h-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                          <circle cx="9" cy="7" r="4"/>
                          <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                          <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                        </svg>
                        <div>
                          <p className="font-semibold text-[#8888aa] text-[0.95rem]">No users found</p>
                          <p className="text-sm mt-1">Try adjusting your search or add a new user.</p>
                        </div>
                      </div>
                    </td>
                  </tr>
                )
                : users.map((user) => (
                  <tr key={user.id} className="border-b border-white/[0.06] hover:bg-[#1a1a25] transition-colors duration-150 last:border-0">
                    {/* User */}
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full flex items-center justify-center text-[0.72rem] font-bold font-display flex-shrink-0 text-[#8078ff]"
                             style={{ background: 'rgba(108,99,255,0.15)', border: '1px solid rgba(108,99,255,0.25)' }}>
                          {getInitials(user.name)}
                        </div>
                        <div>
                          <p className="text-[0.88rem] font-medium text-[#f0f0f8]">{user.name}</p>
                          <p className="text-[0.72rem] text-[#55556a]">#{user.id}</p>
                        </div>
                      </div>
                    </td>
                    {/* Email */}
                    <td className="px-5 py-3.5 text-[0.85rem] text-[#8888aa]">{user.email}</td>
                    {/* Role badge */}
                    <td className="px-5 py-3.5">
                      {user.role === 'Admin' ? (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[0.72rem] font-semibold text-[#a78bfa] border"
                              style={{ background: 'rgba(167,139,250,0.12)', borderColor: 'rgba(167,139,250,0.25)' }}>
                          <span className="w-1.5 h-1.5 rounded-full bg-[#a78bfa]" />
                          Admin
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[0.72rem] font-semibold text-[#38bdf8] border"
                              style={{ background: 'rgba(56,189,248,0.1)', borderColor: 'rgba(56,189,248,0.2)' }}>
                          <span className="w-1.5 h-1.5 rounded-full bg-[#38bdf8]" />
                          User
                        </span>
                      )}
                    </td>
                    {/* Date */}
                    <td className="px-5 py-3.5 text-[0.8rem] text-[#55556a]">{formatDate(user.createdAt)}</td>
                    {/* Actions */}
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-1.5">
                        <button
                          title="Edit"
                          onClick={() => router.push(`/users/${user.id}`)}
                          className="w-8 h-8 rounded-lg border border-white/[0.08] flex items-center justify-center text-[#55556a] hover:bg-[#22222f] hover:border-white/[0.15] hover:text-[#f0f0f8] transition-all duration-150"
                        >
                          <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                          </svg>
                        </button>
                        <button
                          title="Delete"
                          onClick={() => setDeleteModal(user)}
                          className="w-8 h-8 rounded-lg border border-white/[0.08] flex items-center justify-center text-[#55556a] hover:bg-red-500/10 hover:border-red-500/30 hover:text-red-400 transition-all duration-150"
                        >
                          <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="3 6 5 6 21 6"/>
                            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              }
            </tbody>
          </table>
        </div>
      </div>

      {/* Delete Modal */}
      {deleteModal && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[200] animate-fade-in"
          onClick={() => !deleting && setDeleteModal(null)}
        >
          <div
            className="bg-[#111118] border border-white/[0.08] rounded-2xl p-7 max-w-sm w-[90%] animate-modal-in"
            style={{ boxShadow: '0 24px 80px rgba(0,0,0,0.5)' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-12 h-12 bg-red-500/10 rounded-xl flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-red-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="3 6 5 6 21 6"/>
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
              </svg>
            </div>
            <h2 className="font-display font-bold text-[1.05rem] text-[#f0f0f8] mb-2">Delete User</h2>
            <p className="text-[0.87rem] text-[#8888aa] leading-relaxed mb-6">
              Are you sure you want to delete <strong className="text-[#f0f0f8]">{deleteModal.name}</strong>?
              This action cannot be undone.
            </p>
            <div className="flex items-center justify-end gap-2.5">
              <button
                onClick={() => setDeleteModal(null)}
                disabled={deleting}
                className="px-4 py-2 rounded-[10px] text-[0.875rem] font-semibold bg-[#1a1a25] text-[#8888aa] border border-white/[0.07] hover:bg-[#22222f] hover:text-[#f0f0f8] transition-all duration-150 disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                disabled={deleting}
                className="px-4 py-2 rounded-[10px] text-[0.875rem] font-semibold flex items-center gap-2 bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500/20 transition-all duration-150 disabled:opacity-50"
              >
                {deleting && <span className="spinner" />}
                {deleting ? 'Deleting…' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
