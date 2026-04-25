import { cn } from '../utils/cn';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'primary' | 'neonPink' | 'neonGreen' | 'neonYellow' | 'outline' | 'ghost';
  className?: string;
}

export function Badge({ children, variant = 'primary', className }: BadgeProps) {
  const variants = {
    primary: 'bg-primary/20 text-indigo-300 border border-primary/30',
    neonPink: 'bg-neonPink/20 text-pink-300 border border-neonPink/30',
    neonGreen: 'bg-neonGreen/20 text-emerald-300 border border-neonGreen/30',
    neonYellow: 'bg-neonYellow/20 text-amber-300 border border-neonYellow/30',
    outline: 'border border-gray-600 text-gray-400',
    ghost: 'bg-transparent text-gray-400',
  };

  return (
    <span
      className={cn(
        'px-2.5 py-0.5 rounded-full text-xs font-medium tracking-wide uppercase',
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
