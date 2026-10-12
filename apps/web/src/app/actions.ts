'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

import { DEMO_SESSION_COOKIE, DEMO_SESSION_VALUE } from '@/lib/demo-session';

export async function startDemoSession(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(DEMO_SESSION_COOKIE, DEMO_SESSION_VALUE, {
    httpOnly: true,
    maxAge: 60 * 60,
    path: '/',
    sameSite: 'strict',
    secure: process.env.NODE_ENV === 'production',
  });
  redirect('/dashboard');
}

export async function endDemoSession(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(DEMO_SESSION_COOKIE);
  redirect('/login');
}
