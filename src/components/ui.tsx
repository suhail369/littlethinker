import { useEffect, useRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import type { ModuleColor } from '../content/types';

export const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(' ');

/** Static class names per colour (Tailwind needs full strings). */
export const COLORS: Record<ModuleColor, { bg: string; soft: string; text: string; ring: string; bar: string; border: string }> = {
  violet: { bg: 'bg-violet-500', soft: 'bg-violet-50', text: 'text-violet-700', ring: 'ring-violet-200', bar: 'bg-violet-400', border: 'border-violet-200' },
  sky: { bg: 'bg-sky-500', soft: 'bg-sky-50', text: 'text-sky-700', ring: 'ring-sky-200', bar: 'bg-sky-400', border: 'border-sky-200' },
  mint: { bg: 'bg-emerald-500', soft: 'bg-emerald-50', text: 'text-emerald-700', ring: 'ring-emerald-200', bar: 'bg-emerald-400', border: 'border-emerald-200' },
  peach: { bg: 'bg-orange-400', soft: 'bg-orange-50', text: 'text-orange-700', ring: 'ring-orange-200', bar: 'bg-orange-300', border: 'border-orange-200' },
  sun: { bg: 'bg-amber-400', soft: 'bg-amber-50', text: 'text-amber-700', ring: 'ring-amber-200', bar: 'bg-amber-300', border: 'border-amber-200' },
  rose: { bg: 'bg-rose-400', soft: 'bg-rose-50', text: 'text-rose-700', ring: 'ring-rose-200', bar: 'bg-rose-300', border: 'border-rose-200' },
  teal: { bg: 'bg-teal-500', soft: 'bg-teal-50', text: 'text-teal-700', ring: 'ring-teal-200', bar: 'bg-teal-400', border: 'border-teal-200' },
  indigo: { bg: 'bg-indigo-500', soft: 'bg-indigo-50', text: 'text-indigo-700', ring: 'ring-indigo-200', bar: 'bg-indigo-400', border: 'border-indigo-200' },
  lime: { bg: 'bg-lime-500', soft: 'bg-lime-50', text: 'text-lime-700', ring: 'ring-lime-200', bar: 'bg-lime-400', border: 'border-lime-200' },
  amber: { bg: 'bg-amber-500', soft: 'bg-amber-50', text: 'text-amber-800', ring: 'ring-amber-200', bar: 'bg-amber-400', border: 'border-amber-200' },
};

type Variant = 'primary' | 'secondary' | 'ghost' | 'success' | 'danger' | 'soft';
const VARIANT: Record<Variant, string> = {
  primary: 'bg-brand-500 text-white hover:bg-brand-600 shadow-[0_4px_0_var(--color-brand-700)] active:translate-y-[2px] active:shadow-[0_2px_0_var(--color-brand-700)]',
  secondary: 'bg-white text-ink border-2 border-brand-200 hover:border-brand-400 hover:bg-brand-50',
  ghost: 'bg-transparent text-ink-soft hover:bg-brand-50 hover:text-ink',
  success: 'bg-emerald-500 text-white hover:bg-emerald-600 shadow-[0_4px_0_#047857] active:translate-y-[2px] active:shadow-[0_2px_0_#047857]',
  danger: 'bg-rose-500 text-white hover:bg-rose-600',
  soft: 'bg-brand-50 text-brand-700 hover:bg-brand-100',
};

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; size?: 'sm' | 'md' | 'lg' }) {
  return (
    <button
      type="button"
      {...rest}
      className={cx(
        'inline-flex items-center justify-center gap-2 rounded-2xl font-bold transition-all select-none disabled:opacity-45 disabled:shadow-none disabled:translate-y-0',
        size === 'sm' && 'px-3 py-1.5 text-sm',
        size === 'md' && 'px-5 py-2.5 text-base',
        size === 'lg' && 'px-7 py-3.5 text-lg',
        VARIANT[variant],
        className,
      )}
    >
      {children}
    </button>
  );
}

export function LinkButton({
  to,
  variant = 'primary',
  size = 'md',
  className,
  children,
}: {
  to: string;
  variant?: Variant;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  children: ReactNode;
}) {
  return (
    <Link
      to={to}
      className={cx(
        'inline-flex items-center justify-center gap-2 rounded-2xl font-bold transition-all select-none',
        size === 'sm' && 'px-3 py-1.5 text-sm',
        size === 'md' && 'px-5 py-2.5 text-base',
        size === 'lg' && 'px-7 py-3.5 text-lg',
        VARIANT[variant],
        className,
      )}
    >
      {children}
    </Link>
  );
}

export function Card({ children, className, as: As = 'div' }: { children: ReactNode; className?: string; as?: 'div' | 'section' | 'article' }) {
  return <As className={cx('rounded-3xl bg-white p-5 shadow-[0_6px_24px_-12px_rgba(60,50,140,0.25)] ring-1 ring-brand-100 print-card', className)}>{children}</As>;
}

export function ProgressBar({ value, className, color = 'bg-brand-400', label }: { value: number; className?: string; color?: string; label?: string }) {
  const pct = Math.round(Math.max(0, Math.min(1, value)) * 100);
  return (
    <div
      className={cx('h-3 w-full overflow-hidden rounded-full bg-brand-100', className)}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={pct}
      aria-label={label ?? 'Progress'}
    >
      <div className={cx('h-full rounded-full transition-all duration-500', color)} style={{ width: `${pct}%` }} />
    </div>
  );
}

export function Pill({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cx('inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold', className ?? 'bg-brand-50 text-brand-700')}>{children}</span>;
}

export function PageTitle({ emoji, title, subtitle, children }: { emoji?: string; title: string; subtitle?: string; children?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 className="text-3xl font-black tracking-tight sm:text-4xl">
          {emoji && <span className="mr-2" aria-hidden>{emoji}</span>}
          {title}
        </h1>
        {subtitle && <p className="mt-1 text-lg text-ink-soft">{subtitle}</p>}
      </div>
      {children}
    </div>
  );
}

export function Modal({ open, onClose, title, children, wide }: { open: boolean; onClose: () => void; title: string; children: ReactNode; wide?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    ref.current?.focus();
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/30 p-4 backdrop-blur-sm" onClick={onClose}>
      <div
        ref={ref}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(e) => e.stopPropagation()}
        className={cx('max-h-[90vh] w-full overflow-auto rounded-3xl bg-white p-6 shadow-2xl animate-pop', wide ? 'max-w-3xl' : 'max-w-md')}
      >
        <div className="mb-4 flex items-start justify-between gap-3">
          <h2 className="text-2xl font-black">{title}</h2>
          <button onClick={onClose} aria-label="Close" className="rounded-full px-2 text-2xl leading-none text-ink-soft hover:bg-brand-50">
            ×
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function Feedback({ kind, children }: { kind: 'good' | 'try' | 'info' | 'hint'; children: ReactNode }) {
  const styles = {
    good: 'bg-emerald-50 text-emerald-800 ring-emerald-200',
    try: 'bg-amber-50 text-amber-900 ring-amber-200',
    info: 'bg-sky-50 text-sky-900 ring-sky-200',
    hint: 'bg-violet-50 text-violet-900 ring-violet-200',
  }[kind];
  const icon = { good: '🎉', try: '💪', info: '💡', hint: '🔦' }[kind];
  return (
    <div role="status" className={cx('flex gap-3 rounded-2xl p-4 ring-1 animate-fade-up', styles)}>
      <span className="text-xl" aria-hidden>{icon}</span>
      <div className="min-w-0 flex-1 whitespace-pre-line leading-relaxed">{children}</div>
    </div>
  );
}

export function CodeBlock({ code, className }: { code: string; className?: string }) {
  return (
    <pre className={cx('code-font overflow-x-auto rounded-2xl bg-[#1f1d36] p-4 text-[15px] leading-relaxed text-[#f4f1ff]', className)}>
      <code>{highlightPython(code)}</code>
    </pre>
  );
}

const KW = new Set(['if', 'else', 'elif', 'for', 'while', 'in', 'def', 'return', 'and', 'or', 'not', 'True', 'False', 'None', 'import', 'from', 'break', 'continue', 'pass', 'range', 'print', 'input', 'int', 'str', 'len']);

/** Tiny syntax highlighter for read-only snippets (the editor uses CodeMirror). */
function highlightPython(code: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /(#.*$)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|(\b\d+(?:\.\d+)?\b)|(\b[A-Za-z_][A-Za-z0-9_]*\b)/gm;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(code))) {
    if (m.index > last) out.push(code.slice(last, m.index));
    if (m[1]) out.push(<span key={i++} className="text-[#8f8bb3] italic">{m[1]}</span>);
    else if (m[2]) out.push(<span key={i++} className="text-[#9ee6a8]">{m[2]}</span>);
    else if (m[3]) out.push(<span key={i++} className="text-[#ffc983]">{m[3]}</span>);
    else if (m[4] && KW.has(m[4])) out.push(<span key={i++} className="text-[#c4b5ff] font-semibold">{m[4]}</span>);
    else out.push(m[0]);
    last = re.lastIndex;
  }
  if (last < code.length) out.push(code.slice(last));
  return out;
}

export function Stars({ n, className }: { n: number; className?: string }) {
  return (
    <span className={cx('inline-flex items-center gap-1 font-black text-amber-600', className)}>
      <span aria-hidden>⭐</span>
      {n}
      <span className="sr-only"> stars</span>
    </span>
  );
}

export function EmptyState({ emoji, title, children }: { emoji: string; title: string; children?: ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-2 rounded-3xl border-2 border-dashed border-brand-200 p-8 text-center">
      <div className="text-5xl" aria-hidden>{emoji}</div>
      <div className="text-xl font-black">{title}</div>
      {children && <div className="max-w-md text-ink-soft">{children}</div>}
    </div>
  );
}

export function shuffle<T>(arr: T[], rng: () => number = Math.random): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
