import type { Destination } from '@/types';
import { flagUrl } from '@/lib/utils';

/** Bandeau défilant infini des pays de destination. */
export function DestinationsMarquee({ destinations }: { destinations: Destination[] }) {
    const items = [...destinations, ...destinations];

    return (
        <div className="group relative overflow-hidden border-y border-line py-7 [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
            <div className="flex w-max animate-marquee items-center group-hover:[animation-play-state:paused]">
                {items.map((d, i) => (
                    <div key={`${d.id}-${i}`} className="flex items-center gap-4 px-8" aria-hidden={i >= destinations.length}>
                        <img src={flagUrl(d.country_code, 80)} alt="" width={36} height={24} loading="lazy" className="h-6 w-9 rounded-[5px] object-cover shadow-sm ring-1 ring-black/5" />
                        <span className="font-display text-2xl font-semibold tracking-[-0.03em] whitespace-nowrap text-ink sm:text-3xl">{d.name}</span>
                        <span className="ml-4 size-1.5 rounded-full bg-sun" />
                    </div>
                ))}
            </div>
        </div>
    );
}
