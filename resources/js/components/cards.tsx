import { Link } from '@inertiajs/react';
import { ArrowRight } from 'lucide-react';
import type { Destination, Service } from '@/types';
import { cn, flagUrl } from '@/lib/utils';
import { PlaneGlyph } from './flight-arc';
import { ServiceIcon } from './service-icon';

const pastels = ['bg-sky', 'bg-butter', 'bg-lilac', 'bg-mint'];

export const pastelAt = (i: number) => pastels[i % pastels.length];

/** Carte de service sur fond pastel, sans photo. */
export function ServiceCard({ service, index }: { service: Service; index: number }) {
    return (
        <Link
            href={`/contact?service=${encodeURIComponent(service.title)}`}
            prefetch
            className={cn(
                'group flex h-full min-h-[19rem] flex-col rounded-[1.75rem] p-7 transition-transform duration-500 ease-out-expo hover:-translate-y-1',
                pastelAt(index),
            )}
        >
            <span className="flex size-12 items-center justify-center rounded-full bg-white/80 text-ink transition-all duration-500 ease-out-expo group-hover:-rotate-6 group-hover:bg-ink group-hover:text-white">
                <ServiceIcon name={service.icon} className="size-5" />
            </span>
            <h3 className="h-card mt-auto pt-10">{service.title}</h3>
            <p className="mt-3 line-clamp-3 text-[0.95rem] leading-relaxed text-ink-soft/80">{service.description}</p>
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-ink">
                Démarrer ce projet
                <ArrowRight className="size-4 transition-transform duration-500 ease-out-expo group-hover:translate-x-1" strokeWidth={1.8} />
            </span>
        </Link>
    );
}

/** Carte de destination : photo, puis nom et accroche en dessous. */
export function DestinationCard({ destination }: { destination: Destination }) {
    return (
        <article className="group">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-sky">
                <img
                    src={destination.image}
                    alt={`${destination.city}, ${destination.name}`}
                    loading="lazy"
                    className="size-full object-cover transition-transform duration-[1.4s] ease-out-expo group-hover:scale-[1.06]"
                />
                {/* Trajet affiché au survol */}
                <div className="absolute inset-x-3 bottom-3 flex translate-y-3 items-center gap-2 rounded-full bg-white/90 px-3.5 py-2 text-xs font-medium opacity-0 backdrop-blur transition-all duration-500 ease-out-expo group-hover:translate-y-0 group-hover:opacity-100">
                    <span>Yaoundé</span>
                    <span className="relative h-px flex-1 border-t border-dashed border-ink/30">
                        <PlaneGlyph size={14} className="absolute -top-[7.5px] left-0 text-accent transition-[left] duration-[1.2s] ease-out-expo group-hover:left-[calc(100%-14px)]" />
                    </span>
                    <span>{destination.city}</span>
                </div>
            </div>
            <div className="mt-4 flex items-center gap-2.5">
                <img src={flagUrl(destination.country_code, 40)} alt="" width={20} height={20} className="size-5 rounded-full object-cover ring-1 ring-black/5" />
                <h3 className="text-lg font-medium tracking-[-0.02em]">{destination.name}</h3>
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">{destination.tagline}</p>
        </article>
    );
}
