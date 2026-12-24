import { Link } from '@inertiajs/react';
import { ArrowUpRight, Quote, Star } from 'lucide-react';
import type { Destination, Service, Testimonial } from '@/types';
import { cn, flagUrl, pad } from '@/lib/utils';
import { ServiceIcon } from './service-icon';

export function ServiceCard({ service, index }: { service: Service; index: number }) {
    return (
        <Link
            href={`/contact?service=${encodeURIComponent(service.title)}`}
            prefetch
            className="group flex h-full flex-col rounded-[1.75rem] bg-white p-3 ring-1 ring-line transition-all duration-500 ease-out-expo hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-30px_rgba(11,18,32,0.25)]"
        >
            <div className="relative aspect-[4/3] overflow-hidden rounded-[1.35rem]">
                <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    className="size-full object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.06]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent" />
                <span className="absolute top-3 left-3 flex size-11 items-center justify-center rounded-2xl bg-white/90 text-ink backdrop-blur">
                    <ServiceIcon name={service.icon} className="size-5" />
                </span>
                <span className="absolute right-4 bottom-3 font-display text-sm font-semibold text-white/90 tabular-nums">{pad(index + 1)}</span>
            </div>
            <div className="flex flex-1 flex-col px-3 pt-6 pb-4">
                <h3 className="font-display text-[1.35rem] font-semibold tracking-[-0.03em]">{service.title}</h3>
                <p className="mt-3 line-clamp-3 text-[0.95rem] leading-relaxed text-muted">{service.description}</p>
                <span className="mt-auto flex items-center gap-2 pt-6 text-sm font-medium text-ink">
                    Démarrer ce projet
                    <span className="flex size-7 items-center justify-center rounded-full bg-mist transition-all duration-500 ease-out-expo group-hover:rotate-45 group-hover:bg-sun">
                        <ArrowUpRight className="size-3.5" />
                    </span>
                </span>
            </div>
        </Link>
    );
}

export function DestinationCard({ destination, className }: { destination: Destination; className?: string }) {
    return (
        <article className={cn('group relative aspect-[3/4] overflow-hidden rounded-[1.75rem] bg-ink', className)}>
            <img
                src={destination.image}
                alt={`${destination.city}, ${destination.name}`}
                loading="lazy"
                className="absolute inset-0 size-full object-cover transition-transform duration-[1.4s] ease-out-expo group-hover:scale-[1.07]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent transition-opacity duration-500" />
            <div className="absolute top-4 left-4 flex items-center gap-2 rounded-full bg-white/15 py-1.5 pr-3.5 pl-1.5 text-xs font-medium text-white backdrop-blur-md">
                <img src={flagUrl(destination.country_code, 40)} alt="" width={20} height={20} className="size-5 rounded-full object-cover" />
                {destination.city}
            </div>
            <div className="absolute inset-x-0 bottom-0 p-6">
                <h3 className="font-display text-3xl font-semibold tracking-[-0.035em] text-white">{destination.name}</h3>
                <p className="mt-2 max-w-[16rem] text-sm leading-relaxed text-white/70 transition-all duration-500 ease-out-expo sm:translate-y-2 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100">
                    {destination.tagline}
                </p>
            </div>
        </article>
    );
}

export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
    return (
        <figure className="flex h-full flex-col rounded-[1.75rem] bg-white p-8 ring-1 ring-line sm:p-10">
            <div className="flex items-center justify-between">
                <Quote className="size-9 fill-sun text-sun" strokeWidth={0} />
                <div className="flex gap-0.5" aria-label={`${testimonial.rating} étoiles sur 5`}>
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                        <Star key={i} className="size-4 fill-ink text-ink" strokeWidth={0} />
                    ))}
                </div>
            </div>
            <blockquote className="mt-8 flex-1 font-display text-xl leading-snug font-medium tracking-[-0.02em] text-ink sm:text-[1.4rem]">
                « {testimonial.quote} »
            </blockquote>
            <figcaption className="mt-10 flex items-center gap-4 border-t border-line pt-6">
                <img src={testimonial.avatar} alt="" width={48} height={48} loading="lazy" className="size-12 rounded-full object-cover" />
                <div className="flex-1">
                    <div className="font-semibold">{testimonial.name}</div>
                    <div className="text-sm text-muted">{testimonial.project}</div>
                </div>
                <div className="flex items-center gap-2 rounded-full bg-mist py-1 pr-3 pl-1 text-xs font-medium">
                    <img src={flagUrl(testimonial.country_code, 40)} alt="" width={20} height={20} className="size-5 rounded-full object-cover" />
                    {testimonial.destination}
                </div>
            </figcaption>
        </figure>
    );
}
