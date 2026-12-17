import React from 'react';
import { cn } from '../../hooks/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export const Button = ({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}: ButtonProps) => {
  const variants = {
    primary:
      'bg-electric text-obsidian hover:bg-electric-hover border border-electric font-semibold shadow-[0_10px_30px_rgba(102,140,255,0.22)]',
    secondary:
      'bg-surface text-platinum hover:bg-elevated border border-hairline hover:border-electric/45',
    outline:
      'bg-transparent border border-electric/45 text-platinum hover:bg-electric/12 hover:border-electric',
    ghost:
      'bg-transparent text-silver hover:text-platinum hover:bg-white/[0.04] border border-transparent',
  };

  const sizes = {
    sm: 'px-4 py-2 text-xs tracking-wider uppercase',
    md: 'px-6 py-3 text-sm tracking-wide',
    lg: 'px-7 py-3.5 text-sm md:text-base tracking-wide',
  };

  return (
    <button
      className={cn(
        'inline-flex items-center justify-center rounded-full font-medium transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98] cursor-pointer',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};
