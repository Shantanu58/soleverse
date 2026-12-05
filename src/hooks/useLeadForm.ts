import { useState, type FormEvent } from 'react';
import { isEmail } from '../lib/validate';

const FORM_ACTION: string = import.meta.env.VITE_FORM_ACTION ?? '';

interface Options {
  /** Contact form: also require name + message. Newsletter: email only. */
  requireAllFields?: boolean;
}

export function useLeadForm({ requireAllFields = false }: Options = {}) {
  const [message, setMessage] = useState('');

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;

    if (requireAllFields && !data.name?.trim()) return setMessage('Please enter your name.');
    if (!isEmail(data.email ?? '')) return setMessage('Please enter a valid email.');
    if (requireAllFields && !data.message?.trim()) return setMessage('Please enter a message.');

    if (!FORM_ACTION) {
      return setMessage('Valid, but no backend is connected yet, so nothing was sent.');
    }

    try {
      const res = await fetch(FORM_ACTION, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      setMessage(res.ok ? 'Thank you! Submitted.' : 'Submission failed.');
      if (res.ok) form.reset();
    } catch {
      setMessage('Network error.');
    }
  };

  return { message, onSubmit };
}
