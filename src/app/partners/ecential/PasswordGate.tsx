'use client';

import { useState, useSyncExternalStore } from 'react';
import Image from 'next/image';
import { Eye, EyeSlash } from '@phosphor-icons/react';
import { company } from '@/config/company';

const CORRECT_PASSWORD = 'Ecential2026';
const STORAGE_KEY = 'ec-access';

// Browser-only reads: false on the server and during hydration, the real
// value right after, as the old mount effect did.
const noSubscribe = () => () => {};

export function PasswordGate({ children }: { children: React.ReactNode }) {
  const [granted, setAuthorized] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);
  // WEB 88a (Q16): show-password toggle.
  const [visible, setVisible] = useState(false);
  const mounted = useSyncExternalStore(noSubscribe, () => true, () => false);
  const stored = useSyncExternalStore(
    noSubscribe,
    () => sessionStorage.getItem(STORAGE_KEY) === 'granted',
    () => false,
  );
  const authorized = granted || stored;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === CORRECT_PASSWORD) {
      sessionStorage.setItem(STORAGE_KEY, 'granted');
      setAuthorized(true);
      setError(false);
    } else {
      setError(true);
    }
  };

  // Prevent flash of content before hydration
  if (!mounted) {
    return null;
  }

  if (authorized) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen supports-[height:100svh]:min-h-svh flex items-center justify-center bg-[var(--ec-off-white)] px-4">
      <div className="w-full max-w-sm text-center">
        <Image
          src="/ecential_logo.jpg"
          alt="Ecential"
          width={180}
          height={40}
          className="h-12 w-auto mx-auto mb-8"
        />
        <h1 className="text-2xl font-bold text-[var(--ec-navy)] mb-2">
          This page is password protected
        </h1>
        <p className="text-[var(--ec-gray-400)] mb-8">
          Enter the password to view this page.
        </p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <input
              type={visible ? 'text' : 'password'}
              autoComplete="current-password"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              aria-label="Password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError(false);
              }}
              placeholder="Enter password"
              className={`ec-input text-center px-[52px]! ${error ? 'error' : ''}`}
              autoFocus
            />
            <button
              type="button"
              onClick={() => setVisible((v) => !v)}
              aria-label={visible ? 'Hide password' : 'Show password'}
              aria-pressed={visible}
              className="absolute right-[4px] top-1/2 grid h-[44px] w-[44px] -translate-y-1/2 place-items-center rounded-lg text-[var(--ec-navy)] hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-[var(--ec-blue-ink)]"
            >
              {visible ? <EyeSlash size={20} weight="bold" aria-hidden="true" /> : <Eye size={20} weight="bold" aria-hidden="true" />}
            </button>
          </div>
          {error && (
            <p className="text-sm text-[var(--ec-error)]">Incorrect password. Please try again.</p>
          )}
          <button
            type="submit"
            className="w-full py-3 bg-[var(--ec-blue-ink)] text-white font-semibold text-base rounded-xl hover:bg-[var(--ec-blue-ink-hover)] transition-colors"
          >
            Access Page
          </button>
        </form>
        <p className="mt-6 text-[15px] text-[var(--ec-navy)]">
          Need the password?{' '}
          <a href={company.phoneLink} className="inline-block py-[11px] font-semibold underline underline-offset-2">
            Call {company.phoneFormatted}
          </a>
        </p>
      </div>
    </div>
  );
}
