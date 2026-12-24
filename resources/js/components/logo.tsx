import { Link } from '@inertiajs/react';
import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
    return (
        <Link href="/" prefetch className={cn('flex items-center gap-2.5', className)} aria-label="FUTURELEARN AND SERVICES · Accueil">
            <img src="/images/brand/emblem.png" alt="" width={34} height={34} className="size-[2.1rem] object-contain" />
            <span className="flex flex-col leading-none">
                <span className="text-[0.98rem] font-semibold tracking-[-0.03em] text-ink">FUTURELEARN</span>
                <span className="mt-[3px] text-[0.6rem] font-medium tracking-[0.22em] text-muted uppercase">and services</span>
            </span>
        </Link>
    );
}
