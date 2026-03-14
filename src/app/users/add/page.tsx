import Link from 'next/link';
import UserForm from '@/components/UserForm';

export const metadata = { title: 'Add User — UserForge' };

export default function AddUserPage() {
  return (
    <>
      <div className="px-10 pt-8 pb-0">
        <Link href="/dashboard"
          className="inline-flex items-center gap-1.5 text-[0.83rem] text-[#55556a] hover:text-[#f0f0f8] transition-colors duration-150 mb-4">
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6"/>
          </svg>
          Back to Dashboard
        </Link>
        <h1 className="font-display font-bold text-[1.75rem] tracking-tight text-[#f0f0f8] leading-tight">Add New User</h1>
        <p className="text-[0.87rem] text-[#8888aa] mt-1">Create a new team member account</p>
      </div>
      <div className="px-10 pt-6 pb-10">
        <UserForm mode="add" />
      </div>
    </>
  );
}
