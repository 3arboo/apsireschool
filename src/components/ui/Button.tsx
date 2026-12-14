import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { cn } from '@/utils/cn';

type Variant = 'primary' | 'gold' | 'outline' | 'ghost' | 'white';
type Size = 'sm' | 'md' | 'lg';

const variants: Record<Variant, string> = {
  primary: 'bg-brand-700 text-white hover:bg-brand-600 shadow-card hover:shadow-card-hover',
  gold: 'bg-gold-400 text-charcoal-900 hover:bg-gold-300 shadow-gold',
  outline: 'border-2 border-brand-700 text-brand-700 hover:bg-brand-700 hover:text-white',
  ghost: 'text-brand-700 hover:bg-brand-50',
  white: 'bg-white text-brand-700 hover:bg-brand-50 shadow-card',
};

const sizes: Record<Size, string> = {
  sm: 'px-4 py-2 text-sm gap-1.5',
  md: 'px-6 py-3 text-base gap-2',
  lg: 'px-8 py-4 text-lg gap-2.5',
};

interface BaseProps {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  icon?: ReactNode;
  className?: string;
  children: ReactNode;
}

type ButtonProps = BaseProps & ButtonHTMLAttributes<HTMLButtonElement>;

const buttonBase =
  'inline-flex items-center justify-center rounded-xl font-bold transition-all duration-200 focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:ring-offset-2 disabled:opacity-60 disabled:pointer-events-none active:scale-[0.98]';

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = 'primary', size = 'md', loading, icon, className, children, disabled, ...rest },
  ref
) {
  return (
    <button
      ref={ref}
      className={cn(buttonBase, variants[variant], sizes[size], className)}
      disabled={disabled || loading}
      {...rest}
    >
      {loading ? <Loader2 className="size-5 animate-spin" aria-hidden /> : icon}
      {children}
    </button>
  );
});

interface LinkButtonProps extends BaseProps {
  to: string;
}

export function LinkButton({ variant = 'primary', size = 'md', icon, className, children, to }: LinkButtonProps) {
  return (
    <Link to={to} className={cn(buttonBase, variants[variant], sizes[size], className)}>
      {icon}
      {children}
    </Link>
  );
}

interface AnchorButtonProps extends BaseProps {
  href: string;
  external?: boolean;
}

export function AnchorButton({ variant = 'primary', size = 'md', icon, className, children, href, external }: AnchorButtonProps) {
  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className={cn(buttonBase, variants[variant], sizes[size], className)}
    >
      {icon}
      {children}
    </a>
  );
}
