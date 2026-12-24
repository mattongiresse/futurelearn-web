import { Head } from '@inertiajs/react';
import { Check } from 'lucide-react';
import { DestinationCard, pastelAt } from '@/components/cards';
import { CtaBand } from '@/components/cta-band';
import { PageHero } from '@/components/page-hero';
import { ParallaxImage } from '@/components/parallax-image';
import { Reveal, Stagger, StaggerItem } from '@/components/reveal';
import { ServiceIcon } from '@/components/service-icon';
import { Button, Container, SectionHeading } from '@/components/ui';
import { cn } from '@/lib/utils';
import type { Destination, Service } from '@/types';

export default function Services({ services, destinations }: { services: Service[]; destinations: Destination[] }) {
    return (
        <>
            <Head title="Nos services" />

            <PageHero
                title="Des solutions adaptées à votre projet"
                intro="Un accompagnement complet, transparent et personnalisé pour chaque type de démarche d'immigration."
                image="/images/heroes/passeport.webp"
                imageAlt="Passeport et carte d'embarquement"
            />

            <section className="py-20 sm:py-28">
                <Container>
                    <div className="space-y-20 sm:space-y-28">
                        {services.map((service, i) => (
                            <article key={service.id} id={service.slug} className="grid scroll-mt-32 gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
                                <Reveal className={cn('lg:col-span-6', i % 2 === 1 && 'lg:order-2 lg:col-start-7')}>
                                    <ParallaxImage src={service.image} alt={service.title} strength={6} className="aspect-[4/3] rounded-[1.75rem]" />
                                </Reveal>
                                <Reveal delay={0.08} className={cn('lg:col-span-5', i % 2 === 1 ? 'lg:order-1 lg:col-start-1' : 'lg:col-start-8')}>
                                    <span className={cn('flex size-12 items-center justify-center rounded-full', pastelAt(i))}>
                                        <ServiceIcon name={service.icon} className="size-5" />
                                    </span>
                                    <h2 className="mt-7 text-[clamp(1.75rem,2.8vw,2.4rem)] leading-[1.1] font-medium tracking-[-0.035em]">{service.title}</h2>
                                    <p className="lead mt-4">{service.description}</p>
                                    {service.highlights && service.highlights.length > 0 && (
                                        <ul className="mt-7 space-y-2.5">
                                            {service.highlights.map((h) => (
                                                <li key={h} className="flex items-center gap-3 text-ink-soft">
                                                    <Check className="size-4 shrink-0 text-accent" strokeWidth={2} />
                                                    {h}
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                    <Button href={`/contact?service=${encodeURIComponent(service.title)}`} className="mt-9">
                                        Démarrer ce projet
                                    </Button>
                                </Reveal>
                            </article>
                        ))}
                    </div>
                </Container>
            </section>

            <section className="panel bg-white py-20 sm:py-28">
                <Container>
                    <SectionHeading title="Où souhaitez-vous partir ?" intro="Des démarches adaptées aux exigences de chaque pays." />
                    <Stagger className="mt-14 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-5 lg:grid-cols-4" delay={0.06}>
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
