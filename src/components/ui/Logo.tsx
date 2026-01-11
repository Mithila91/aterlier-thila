import Link from 'next/link';
import Image from 'next/image';

interface LogoProps {
  variant?: 'light' | 'dark';
  className?: string;
}

export function Logo({ variant = 'dark', className = '' }: LogoProps) {
  const logoSrc = variant === 'light' 
    ? '/logos/original-offwhite-logo.svg' 
    : '/logos/original-black-logo.svg';

  return (
    <Link
      href="/"
      className={`group inline-flex items-center ${className}`}
      aria-label="Atelier Thila - Home"
    >
      <Image
        src={logoSrc}
        alt="Atelier Thila"
        width={140}
        height={40}
        className="h-8 sm:h-10 w-auto transition-opacity group-hover:opacity-70"
        priority
      />
    </Link>
  );
}

export function LogoInline({ variant = 'dark', className = '' }: LogoProps) {
  const logoSrc = variant === 'light' 
    ? '/logos/original-offwhite-logo.svg' 
    : '/logos/original-black-logo.svg';

  return (
    <Link
      href="/"
      className={`inline-flex items-center hover:opacity-70 transition-opacity ${className}`}
      aria-label="Atelier Thila - Home"
    >
      <Image
        src={logoSrc}
        alt="Atelier Thila"
        width={120}
        height={35}
        className="h-6 sm:h-8 w-auto"
      />
    </Link>
  );
}
