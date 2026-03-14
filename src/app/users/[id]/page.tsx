'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import UserForm from '@/components/UserForm';
import { User } from '@/types';

function SkeletonForm() {
  return (
    <div className="bg-[#111118] border border-white/[0.07] rounded-2xl p-8 max-w-lg w-full">
      {[1, 2, 3].map((i) => (
        <div key={i} className="mb-5">
          <div className="skeleton w-20 h-3 mb-2" />
          <div className="skeleton w-full h-10" />
        </div>
      ))}
    </div>
  );
}

export default function EditUserPage() {
  const { id } = useParams() as { id: string };
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch(`/api/users/${id}`)
      .then((r) => r.json())
      .then((d) => { if (d.error) throw new Error(d.error); setUser(d.data); })
      .catch((e: Error) => setError(e.message))
      .finally(() => setLoading(false));
  }, [id]);

  const BackLink = () => (
    <Link href="/dashboard"
      className="inline-flex items-center gap-1.5 text-[0.83rem] text-[#55556a] hover:text-[#f0f0f8] transition-colors duration-150 mb-4">
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="15 18 9 12 15 6"/>
      </svg>
      Back to Dashboard
    </Link>
  );

  if (loading) return (
    <>
      <div className="px-10 pt-8 pb-0"><BackLink />
        <h1 className="font-display font-bold text-[1.75rem] tracking-tight text-[#f0f0f8]">Edit User</h1>
      </div>
      <div className="px-10 pt-6 pb-10"><SkeletonForm /></div>
    </>
  );

  if (error || !user) return (
    <>
      <div className="px-10 pt-8 pb-0"><BackLink />
        <h1 className="font-display font-bold text-[1.75rem] tracking-tight text-[#f0f0f8]">User Not Found</h1>
      </div>
      <div className="px-10 pt-6 pb-10">
        <div className="bg-[#111118] border border-white/[0.07] rounded-2xl p-8 max-w-lg text-center">
          <p className="text-red-400 mb-4 text-sm">{error || 'User not found'}</p>
          <Link href="/dashboard"
            className="inline-flex px-4 py-2 rounded-[10px] text-[0.875rem] font-semibold bg-[#1a1a25] text-[#8888aa] border border-white/[0.07] hover:bg-[#22222f] hover:text-[#f0f0f8] transition-all duration-150">
            Return to Dashboard
          </Link>
        </div>
      </div>
    </>
  );

  return (
    <>
      <div className="px-10 pt-8 pb-0">
        <BackLink />
        <h1 className="font-display font-bold text-[1.75rem] tracking-tight text-[#f0f0f8] leading-tight">Edit User</h1>
        <p className="text-[0.87rem] text-[#8888aa] mt-1">
          Updating profile for <strong className="text-[#f0f0f8]">{user.name}</strong>
        </p>
      </div>
      <div className="px-10 pt-6 pb-10">
        <UserForm mode="edit" user={user} />
      </div>
    </>
  );
}
