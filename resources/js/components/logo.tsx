import { Link } from '@inertiajs/react';
import { cn } from '@/lib/utils';

export function Logo({ tone = 'dark', className }: { tone?: 'dark' | 'light'; className?: string }) {
    return (
        <Link href="/" prefetch className={cn('group flex items-center gap-3', className)} aria-label="FUTURELEARN AND SERVICES · Accueil">
            <span
                className={cn(
                    'flex size-11 items-center justify-center rounded-2xl transition-transform duration-500 ease-out-expo group-hover:-rotate-6',
                    tone === 'light' ? 'bg-white' : 'bg-white ring-1 ring-line',
                )}
            >
                <img src="/images/brand/emblem.png" alt="" width={36} height={36} className="size-9 object-contain" />
            </span>
            <span className="flex flex-col leading-none">
                <span className={cn('font-display text-[1.06rem] font-bold tracking-[-0.03em]', tone === 'light' ? 'text-white' : 'text-ink')}>
                    FUTURELEARN
                </span>
                <span className={cn('mt-1 text-[0.62rem] font-semibold tracking-[0.28em] uppercase', tone === 'light' ? 'text-white/50' : 'text-ink/45')}>
                    and services
                </span>
            </span>
        </Link>
    );
}
