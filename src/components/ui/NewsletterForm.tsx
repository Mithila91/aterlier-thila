'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';

interface NewsletterFormProps {
  variant?: 'light' | 'dark';
}

export function NewsletterForm({ variant = 'dark' }: NewsletterFormProps) {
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
      <div className="text-center py-4">
        <p className={`font-sans text-sm ${variant === 'dark' ? 'text-muted-gold' : 'text-muted-gold'}`}>
          Thank you for subscribing! 💫
        </p>
      </div>
    );
  }

  const inputBgClass = variant === 'dark' 
    ? 'bg-soft-black border-soft-black' 
    : 'bg-charcoal border-charcoal';

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <input
        type="email"
        id="newsletter-email"
        name="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Enter your email"
        required
        disabled={status === 'loading'}
        className={`flex-1 px-4 py-3 ${inputBgClass} text-warm-white placeholder:text-soft-silver font-sans text-sm focus:outline-none focus:border-muted-gold transition-colors disabled:opacity-50`}
      />
      <Button 
        type="submit" 
        variant="secondary" 
        isLoading={status === 'loading'}
        disabled={status === 'loading'}
      >
        Subscribe
      </Button>
    </form>
  );
}
