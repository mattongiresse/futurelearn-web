import { Head } from '@inertiajs/react';
import { Check } from 'lucide-react';
import { DestinationCard } from '@/components/cards';
import { CtaBand } from '@/components/cta-band';
import { PageHero } from '@/components/page-hero';
import { ParallaxImage } from '@/components/parallax-image';
import { Reveal, Stagger, StaggerItem } from '@/components/reveal';
import { ServiceIcon } from '@/components/service-icon';
import { Button, Container, SectionHeading } from '@/components/ui';
import { cn, pad } from '@/lib/utils';
import type { Destination, Service } from '@/types';

export default function Services({ services, destinations }: { services: Service[]; destinations: Destination[] }) {
    return (
        <>
            <Head title="Nos services" />

            <PageHero
                eyebrow="Nos expertises"
                title={['Des', 'solutions', <span key="a" className="accent text-sky">sur mesure</span>, 'pour', 'votre', 'projet']}
                intro="Un accompagnement complet, transparent et personnalisé pour chaque type de démarche d'immigration."
                image="/images/heroes/passeport.webp"
                imageAlt="Passeport et carte d'embarquement posés sur un sac de voyage"
            >
                <div className="mt-8 flex flex-wrap gap-2">
                    {services.map((s) => (
                        <a
                            key={s.id}
                            href={`#${s.slug}`}
                            className="rounded-full border border-line px-3.5 py-1.5 text-sm text-ink/70 transition-colors hover:border-ink hover:text-ink"
                        >
                            {s.title}
                        </a>
                    ))}
                </div>
            </PageHero>

            <section className="py-24 sm:py-32">
                <Container>
                    <div className="divide-y divide-line border-y border-line">
                        {services.map((service, i) => (
                            <article
                                key={service.id}
                                id={service.slug}
                                className="grid scroll-mt-28 gap-10 py-14 sm:py-20 lg:grid-cols-12 lg:items-center lg:gap-16"
                            >
                                <Reveal className={cn('lg:col-span-6', i % 2 === 1 && 'lg:order-2 lg:col-start-7')}>
                                    <ParallaxImage
                                        src={service.image}
                                        alt={service.title}
                                        strength={8}
                                        className="aspect-[4/3] rounded-[1.75rem] sm:aspect-[16/11]"
                                    />
                                </Reveal>
                                <Reveal delay={0.1} className={cn('lg:col-span-5', i % 2 === 1 ? 'lg:order-1 lg:col-start-1' : 'lg:col-start-8')}>
                                    <div className="flex items-center gap-4">
                                        <span className="flex size-14 items-center justify-center rounded-2xl bg-sky-soft text-sky-deep">
                                            <ServiceIcon name={service.icon} className="size-6" />
                                        </span>
                                        <span className="font-display text-sm font-semibold text-ink/35 tabular-nums">
                                            {pad(i + 1)} / {pad(services.length)}
                                        </span>
                                    </div>
                                    <h2 className="display-md mt-7">{service.title}</h2>
                                    <p className="mt-5 text-lg leading-relaxed text-muted">{service.description}</p>
                                    {service.highlights && service.highlights.length > 0 && (
                                        <ul className="mt-8 grid gap-3">
                                            {service.highlights.map((h) => (
                                                <li key={h} className="flex items-center gap-3">
                                                    <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-sun">
                                                        <Check className="size-3.5 text-ink" strokeWidth={2.5} />
                                                    </span>
                                                    <span className="text-ink/85">{h}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                    <Button href={`/contact?service=${encodeURIComponent(service.title)}`} className="mt-10">
                                        Démarrer ce projet
                                    </Button>
                                </Reveal>
                            </article>
                        ))}
                    </div>
                </Container>
            </section>

            <section className="bg-mist py-24 sm:py-32">
                <Container>
                    <SectionHeading
                        eyebrow="Destinations"
                        title={
                            <>
                                Où souhaitez-vous <span className="accent">partir</span> ?
                            </>
                        }
                        intro="Chaque pays a ses règles. Nous les connaissons, et nous préparons votre dossier en conséquence."
                    />
                    <Stagger className="mt-16 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
                        {destinations.map((d) => (
                            <StaggerItem key={d.id}>
                                <DestinationCard destination={d} />
                            </StaggerItem>
                        ))}
                    </Stagger>
                </Container>
            </section>

            <CtaBand />
        </>
    );
}
