'use client';

import { useState } from 'react';

export function FooterNewsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    // Simulate API call - replace with actual newsletter subscription logic
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    setStatus('success');
    setEmail('');
  };

  if (status === 'success') {
    return (
      <p className="font-sans text-sm text-muted-gold">
        Thank you for subscribing! 💫
      </p>
    );
  }

  return (
    <form className="space-y-3" onSubmit={handleSubmit}>
      <div>
        <label htmlFor="footer-email" className="sr-only">
          Email address
        </label>
        <input
          type="email"
          id="footer-email"
          name="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Your email"
          required
          disabled={status === 'loading'}
          className="w-full px-4 py-3 bg-charcoal border border-charcoal text-warm-white placeholder:text-soft-silver font-sans text-sm focus:outline-none focus:border-muted-gold transition-colors disabled:opacity-50"
        />
      </div>
      <button
        type="submit"
        disabled={status === 'loading'}
        className="w-full px-4 py-3 bg-muted-gold text-soft-black font-sans text-sm font-medium hover:bg-muted-gold/90 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-muted-gold focus-visible:ring-offset-2 focus-visible:ring-offset-soft-black disabled:opacity-50"
      >
        {status === 'loading' ? 'Subscribing...' : 'Subscribe'}
      </button>
    </form>
  );
}
