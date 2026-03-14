'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { User, CreateUserInput, Role } from '@/types';

interface UserFormProps {
  user?: User;
  mode: 'add' | 'edit';
}

interface FormErrors { name?: string; email?: string; role?: string; }

export default function UserForm({ user, mode }: UserFormProps) {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState<CreateUserInput>({ name: '', email: '', role: 'User' });
  const [errors, setErrors] = useState<FormErrors>({});

  useEffect(() => {
    if (user) setForm({ name: user.name, email: user.email, role: user.role as Role });
  }, [user]);

  const validate = () => {
    const e: FormErrors = {};
    if (!form.name.trim()) e.name = 'Name is required';
    else if (form.name.trim().length < 2) e.name = 'Minimum 2 characters';
    if (!form.email.trim()) e.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Invalid email format';
    if (!form.role) e.role = 'Role is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (field: keyof CreateUserInput) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      setForm((p) => ({ ...p, [field]: e.target.value }));
      if (errors[field]) setErrors((p) => ({ ...p, [field]: undefined }));
    };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    try {
      const res = await fetch(
        mode === 'edit' ? `/api/users/${user!.id}` : '/api/users',
        { method: mode === 'edit' ? 'PUT' : 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) }
      );
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Something went wrong');
      toast.success(mode === 'add' ? 'User created!' : 'User updated!');
      router.push('/dashboard');
      router.refresh();
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass = (field: keyof FormErrors) =>
    `w-full bg-[#1a1a25] border rounded-[10px] px-3.5 py-2.5 text-[0.9rem] text-[#f0f0f8] outline-none transition-all duration-200 placeholder:text-[#55556a] ${
      errors[field]
        ? 'border-red-500 focus:border-red-500'
        : 'border-white/[0.07] focus:border-[#6c63ff]'
    }`;

  return (
    <form onSubmit={handleSubmit} noValidate
      className="bg-[#111118] border border-white/[0.07] rounded-2xl p-8 max-w-lg w-full">

      {/* Name */}
      <div className="mb-5">
        <label className="block text-[0.8rem] font-semibold text-[#8888aa] mb-2 tracking-wide">
          Full Name <span className="text-red-400">*</span>
        </label>
        <input
          type="text"
          className={inputClass('name')}
          placeholder="e.g. Jane Smith"
          value={form.name}
          onChange={handleChange('name')}
          style={!errors.name ? { boxShadow: form.name ? undefined : undefined } : {}}
          onFocus={(e) => { if (!errors.name) e.target.style.boxShadow = '0 0 0 3px rgba(108,99,255,0.2)'; }}
          onBlur={(e) => { e.target.style.boxShadow = ''; }}
        />
        {errors.name && <p className="text-[0.76rem] text-red-400 mt-1.5">{errors.name}</p>}
      </div>

      {/* Email */}
      <div className="mb-5">
        <label className="block text-[0.8rem] font-semibold text-[#8888aa] mb-2 tracking-wide">
          Email Address <span className="text-red-400">*</span>
        </label>
        <input
          type="email"
          className={inputClass('email')}
          placeholder="e.g. jane@example.com"
          value={form.email}
          onChange={handleChange('email')}
          onFocus={(e) => { if (!errors.email) e.target.style.boxShadow = '0 0 0 3px rgba(108,99,255,0.2)'; }}
          onBlur={(e) => { e.target.style.boxShadow = ''; }}
        />
        {errors.email && <p className="text-[0.76rem] text-red-400 mt-1.5">{errors.email}</p>}
      </div>

      {/* Role */}
      <div className="mb-5">
        <label className="block text-[0.8rem] font-semibold text-[#8888aa] mb-2 tracking-wide">
          Role <span className="text-red-400">*</span>
        </label>
        <div className="grid grid-cols-2 gap-3">
          {(['User', 'Admin'] as Role[]).map((r) => (
            <label
              key={r}
              className={`flex items-center gap-3 p-3.5 rounded-[10px] border cursor-pointer transition-all duration-150 ${
                form.role === r
                  ? r === 'Admin'
                    ? 'bg-[rgba(167,139,250,0.1)] border-[rgba(167,139,250,0.3)]'
                    : 'bg-[rgba(56,189,248,0.08)] border-[rgba(56,189,248,0.25)]'
                  : 'bg-[#1a1a25] border-white/[0.07] hover:border-white/[0.15]'
              }`}
            >
              <input type="radio" name="role" value={r} checked={form.role === r}
                onChange={handleChange('role')} className="sr-only" />
              <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                form.role === r
                  ? r === 'Admin' ? 'border-[#a78bfa]' : 'border-[#38bdf8]'
                  : 'border-[#55556a]'
              }`}>
                {form.role === r && (
                  <div className={`w-2 h-2 rounded-full ${r === 'Admin' ? 'bg-[#a78bfa]' : 'bg-[#38bdf8]'}`} />
                )}
              </div>
              <div>
                <p className={`text-[0.85rem] font-semibold ${
                  form.role === r
                    ? r === 'Admin' ? 'text-[#a78bfa]' : 'text-[#38bdf8]'
                    : 'text-[#8888aa]'
                }`}>{r}</p>
                <p className="text-[0.72rem] text-[#55556a] mt-0.5">
                  {r === 'Admin' ? 'Full access' : 'Standard access'}
                </p>
              </div>
            </label>
          ))}
        </div>
        {errors.role && <p className="text-[0.76rem] text-red-400 mt-1.5">{errors.role}</p>}
      </div>

      {/* Info hint */}
      <div className="bg-[#1a1a25] border border-white/[0.07] rounded-[10px] px-4 py-3 text-[0.82rem] text-[#8888aa] leading-relaxed mb-6">
        {form.role === 'Admin'
          ? <><strong className="text-[#a78bfa]">Admin</strong> — Can manage all users, settings, and system configuration.</>
          : <><strong className="text-[#38bdf8]">User</strong> — Standard account with limited access to the platform.</>
        }
      </div>

      {/* Actions */}
      <div className="flex items-center gap-3 pt-5 border-t border-white/[0.07]">
        <button type="submit" disabled={submitting}
          className="flex items-center gap-2 px-5 py-2.5 rounded-[10px] text-[0.875rem] font-semibold bg-[#6c63ff] text-white transition-all duration-150 hover:bg-[#8078ff] disabled:opacity-50 disabled:cursor-not-allowed"
          style={{ boxShadow: '0 0 20px rgba(108,99,255,0.3)' }}>
          {submitting && <span className="spinner" />}
          {submitting
            ? (mode === 'add' ? 'Creating…' : 'Saving…')
            : (mode === 'add' ? 'Create User' : 'Save Changes')}
        </button>
        <button type="button" disabled={submitting}
          onClick={() => router.push('/dashboard')}
          className="px-5 py-2.5 rounded-[10px] text-[0.875rem] font-semibold bg-[#1a1a25] text-[#8888aa] border border-white/[0.07] hover:bg-[#22222f] hover:text-[#f0f0f8] transition-all duration-150 disabled:opacity-50">
          Cancel
        </button>
      </div>
    </form>
  );
}
