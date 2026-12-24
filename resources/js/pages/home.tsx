import { Head } from '@inertiajs/react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowLeft, ArrowRight, ShieldCheck } from 'lucide-react';
import { useRef } from 'react';
import { DestinationCard, ServiceCard, TestimonialCard } from '@/components/cards';
import { Counter } from '@/components/counter';
import { CtaBand } from '@/components/cta-band';
import { DestinationsMarquee } from '@/components/destinations-marquee';
import { ParallaxImage } from '@/components/parallax-image';
import { Reveal, RevealWords, Stagger, StaggerItem } from '@/components/reveal';
import { Button, Container, Eyebrow, SectionHeading, TextLink } from '@/components/ui';
import { WhatsAppIcon } from '@/components/whatsapp-fab';
import { easeOutExpo } from '@/lib/motion';
import { flagUrl, pad } from '@/lib/utils';
import type { Destination, Service, Testimonial, TextItem } from '@/types';

type HomeProps = {
    destinations: Destination[];
    services: Service[];
    testimonials: Testimonial[];
    whyUs: TextItem[];
    process: TextItem[];
};

export default function Home({ destinations, services, testimonials, whyUs, process }: HomeProps) {
    return (
        <>
            <Head title="Agence d'immigration à Yaoundé" />
            <Hero destinations={destinations} servicesCount={services.length} />
            <DestinationsMarquee destinations={destinations} />
            <ServicesSection services={services} />
            <DestinationsSection destinations={destinations} />
            <WhyUsSection items={whyUs} destinationsCount={destinations.length} servicesCount={services.length} stepsCount={process.length} />
            <ProcessSection steps={process} />
            {testimonials.length > 0 && <TestimonialsSection testimonials={testimonials} />}
            <CtaBand />
        </>
    );
}

/* ------------------------------------------------------------------ */

function Hero({ destinations, servicesCount }: { destinations: Destination[]; servicesCount: number }) {
    const ref = useRef<HTMLElement>(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
    const sunY = useTransform(scrollYProgress, [0, 1], ['0%', '40%']);

    return (
        <section ref={ref} className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-24">
            <div aria-hidden className="pointer-events-none absolute -top-40 right-[-10%] size-[42rem] rounded-full bg-sky/10 blur-[100px]" />

            <Container className="relative">
                <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: easeOutExpo }}>
                    <Eyebrow>Agence d'immigration · Yaoundé</Eyebrow>
                </motion.div>

                <RevealWords
                    className="display-xl mt-7 max-w-[15ch]"
                    delay={0.15}
                    words={[
                        'Réalisez',
                        'votre',
                        'projet',
                        "d'immigration",
                        'en',
                        'toute',
                        <span key="s" className="accent text-sky">sérénité.</span>,
                    ]}
                />

                <div className="mt-14 grid gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-10">
                    <motion.div
                        className="flex flex-col lg:col-span-4"
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, ease: easeOutExpo, delay: 0.7 }}
                    >
                        <p className="text-lg leading-relaxed text-muted">
                            Nous accompagnons étudiants, travailleurs et familles dans toutes leurs démarches d'immigration, avec professionnalisme,
                            transparence et un suivi personnalisé.
                        </p>
                        <div className="mt-9 flex flex-wrap gap-3">
                            <Button href="/contact" size="lg">
                                Demander une consultation
                            </Button>
                            <Button href="/services" variant="outline" size="lg" icon={false}>
                                Nos services
                            </Button>
                        </div>

                        <dl className="mt-auto grid grid-cols-3 gap-4 border-t border-line pt-8 max-lg:mt-12">
                            <div>
                                <dt className="text-xs text-muted">Destinations</dt>
                                <dd className="mt-1 font-display text-3xl font-semibold tracking-[-0.04em]">
                                    <Counter to={destinations.length} />
                                </dd>
                            </div>
                            <div>
                                <dt className="text-xs text-muted">Services</dt>
                                <dd className="mt-1 font-display text-3xl font-semibold tracking-[-0.04em]">
                                    <Counter to={servicesCount} />
                                </dd>
                            </div>
                            <div>
                                <dt className="text-xs text-muted">Suivi</dt>
                                <dd className="mt-2.5 flex items-center gap-1.5 text-sm font-semibold">
                                    <WhatsAppIcon className="size-4 text-[#1fbe5a]" /> WhatsApp
                                </dd>
                            </div>
                        </dl>
                    </motion.div>

                    <div className="relative lg:col-span-8">
                        {/* Le soleil du logo */}
                        <motion.div
                            aria-hidden
                            style={{ y: sunY }}
                            className="absolute -top-10 -right-6 size-40 sm:-top-16 sm:-right-10 sm:size-64"
                        >
                            <motion.div
                                className="size-full rounded-full bg-sun"
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ duration: 1.4, ease: easeOutExpo, delay: 0.5 }}
                            />
                        </motion.div>

                        <motion.div
                            className="relative"
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1.3, ease: easeOutExpo, delay: 0.35 }}
                        >
                            <ParallaxImage
                                src="/images/heroes/hublot.webp"
                                alt="Aile d'avion au-dessus des nuages au coucher du soleil"
                                priority
                                strength={8}
                                className="aspect-[4/3] rounded-[1.75rem] sm:aspect-[16/10] sm:rounded-[2rem]"
                            />
                        </motion.div>

                        {/* Carte flottante : destinations */}
                        <motion.div
                            className="absolute -bottom-8 left-4 flex items-center gap-4 rounded-2xl bg-white/95 p-3 pr-5 shadow-[0_24px_60px_-20px_rgba(11,18,32,0.35)] ring-1 ring-line backdrop-blur sm:-left-8 sm:bottom-10"
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1, ease: easeOutExpo, delay: 1.1 }}
                        >
                            <div className="flex -space-x-2">
                                {destinations.slice(0, 4).map((d) => (
                                    <img
                                        key={d.id}
                                        src={flagUrl(d.country_code, 40)}
                                        alt=""
                                        width={32}
                                        height={32}
                                        className="size-8 rounded-full object-cover ring-2 ring-white"
                                    />
                                ))}
                            </div>
                            <div>
                                <div className="text-sm font-semibold">{destinations.length} pays de destination</div>
                                <div className="text-xs text-muted">Europe, Amérique, Asie</div>
                            </div>
                        </motion.div>

                        {/* Carte flottante : suivi */}
                        <motion.div
                            className="absolute top-6 left-6 hidden items-center gap-3 rounded-2xl bg-ink/70 p-2.5 pr-4 text-white backdrop-blur-md sm:flex"
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1, ease: easeOutExpo, delay: 1.3 }}
                        >
                            <span className="flex size-9 items-center justify-center rounded-xl bg-sun text-ink">
                                <ShieldCheck className="size-5" strokeWidth={1.8} />
                            </span>
                            <span className="text-sm leading-tight">
                                <span className="block font-semibold">Dossier vérifié</span>
                                <span className="text-white/60">étape par étape</span>
                            </span>
                        </motion.div>
                    </div>
                </div>
            </Container>
        </section>
    );
}

/* ------------------------------------------------------------------ */

function ServicesSection({ services }: { services: Service[] }) {
    const featured = services.filter((s) => s.is_featured).slice(0, 4);

    return (
        <section className="bg-mist py-24 sm:py-32">
            <Container>
                <SectionHeading
                    eyebrow="Nos services"
                    title={
                        <>
                            Un accompagnement pour <span className="accent">chaque</span> projet
                        </>
                    }
                    intro="Études, travail, famille ou installation durable : nous préparons votre dossier avec vous, pièce par pièce."
                    action={<TextLink href="/services">Voir les {services.length} services</TextLink>}
                />
                <Stagger className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {featured.map((service, i) => (
                        <StaggerItem key={service.id}>
                            <ServiceCard service={service} index={i} />
                        </StaggerItem>
                    ))}
                </Stagger>
            </Container>
        </section>
    );
}

/* ------------------------------------------------------------------ */

function DestinationsSection({ destinations }: { destinations: Destination[] }) {
    const track = useRef<HTMLDivElement>(null);
    const { scrollXProgress } = useScroll({ container: track });

    const scroll = (direction: 1 | -1) => {
        const el = track.current;
        if (!el) return;
        el.scrollBy({ left: direction * el.clientWidth * 0.75, behavior: 'smooth' });
    };

    return (
        <section className="overflow-hidden py-24 sm:py-32">
            <Container>
                <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
                    <Reveal className="max-w-2xl">
                        <Eyebrow>Destinations</Eyebrow>
                        <h2 className="display-lg mt-5">
                            Le monde, <span className="accent">à portée</span> de dossier
                        </h2>
                        <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted">
                            Explorez les pays qui peuvent accueillir votre projet d'études, de travail ou de vie.
                        </p>
                    </Reveal>
                    <Reveal delay={0.1} className="flex gap-2">
                        <button
                            type="button"
                            onClick={() => scroll(-1)}
                            className="flex size-14 items-center justify-center rounded-full border border-line transition-colors hover:border-ink hover:bg-ink hover:text-white"
                            aria-label="Destinations précédentes"
                        >
                            <ArrowLeft className="size-5" />
                        </button>
                        <button
                            type="button"
                            onClick={() => scroll(1)}
                            className="flex size-14 items-center justify-center rounded-full bg-ink text-white transition-colors hover:bg-sky"
                            aria-label="Destinations suivantes"
                        >
                            <ArrowRight className="size-5" />
                        </button>
                    </Reveal>
                </div>
            </Container>

            <div
                ref={track}
                className="mt-14 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-5 pb-4 [scrollbar-width:none] sm:px-8 lg:px-[max(3rem,calc((100vw-84rem)/2+3rem))] [&::-webkit-scrollbar]:hidden"
            >
                {destinations.map((d, i) => (
                    <motion.div
                        key={d.id}
                        className="w-[78vw] shrink-0 snap-start sm:w-[22rem]"
                        initial={{ opacity: 0, x: 60 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 1, ease: easeOutExpo, delay: Math.min(i, 4) * 0.07 }}
                    >
                        <DestinationCard destination={d} />
                    </motion.div>
                ))}
            </div>

            <Container>
                <div className="mt-8 h-px w-full bg-line">
                    <motion.div style={{ scaleX: scrollXProgress }} className="h-px origin-left bg-ink" />
                </div>
            </Container>
        </section>
    );
}

/* ------------------------------------------------------------------ */

function WhyUsSection({
    items,
    destinationsCount,
    servicesCount,
    stepsCount,
}: {
    items: TextItem[];
    destinationsCount: number;
    servicesCount: number;
    stepsCount: number;
}) {
    return (
        <section className="relative overflow-hidden bg-ink py-24 text-white sm:py-32">
            <div aria-hidden className="pointer-events-none absolute -top-32 -left-32 size-[30rem] rounded-full bg-sun/15 blur-[120px]" />
            <div aria-hidden className="pointer-events-none absolute right-0 bottom-0 size-[36rem] rounded-full bg-sky/15 blur-[140px]" />
            <div aria-hidden className="grain pointer-events-none absolute inset-0 opacity-[0.04]" />

            <Container className="relative">
                <div className="grid gap-16 lg:grid-cols-12">
                    <div className="lg:col-span-6">
                        <Reveal>
                            <Eyebrow tone="light">Pourquoi nous</Eyebrow>
                            <h2 className="display-md mt-5 max-w-xl">
                                Un accompagnement <span className="accent text-sun">humain</span>, du premier conseil jusqu'au départ.
                            </h2>
                        </Reveal>
                        <Reveal delay={0.1} className="relative mt-12">
                            <ParallaxImage
                                src="/images/heroes/equipe.webp"
                                alt="L'équipe FUTURELEARN en réunion"
                                className="aspect-[4/3] rounded-[1.75rem]"
                            />
                            <div className="absolute bottom-4 left-4 rounded-full bg-white px-4 py-2 text-sm font-medium text-ink">
                                Une équipe à votre écoute
                            </div>
                        </Reveal>
                    </div>

                    <div className="flex flex-col lg:col-span-5 lg:col-start-8 lg:pt-28">
                        <Stagger className="divide-y divide-white/10 border-y border-white/10">
                            {items.map((item, i) => (
                                <StaggerItem key={item.title} className="group grid grid-cols-[3rem_1fr] gap-4 py-8">
                                    <span className="font-display text-sm font-semibold text-sun tabular-nums">{pad(i + 1)}</span>
                                    <div>
                                        <h3 className="font-display text-2xl font-semibold tracking-[-0.03em]">{item.title}</h3>
                                        <p className="mt-3 leading-relaxed text-white/60">{item.description}</p>
                                    </div>
                                </StaggerItem>
                            ))}
                        </Stagger>

                        <Reveal className="mt-12 grid grid-cols-3 gap-6">
                            {[
                                { value: destinationsCount, label: 'pays de destination' },
                                { value: servicesCount, label: 'services sur mesure' },
                                { value: stepsCount, label: 'étapes claires' },
                            ].map((stat) => (
                                <div key={stat.label}>
                                    <div className="font-display text-5xl font-semibold tracking-[-0.05em] sm:text-6xl">
                                        <Counter to={stat.value} />
                                    </div>
                                    <div className="mt-2 text-sm text-white/50">{stat.label}</div>
                                </div>
                            ))}
                        </Reveal>
                    </div>
                </div>
            </Container>
        </section>
    );
}

/* ------------------------------------------------------------------ */

function ProcessSection({ steps }: { steps: TextItem[] }) {
    const ref = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 60%'] });

    return (
        <section className="py-24 sm:py-32">
            <Container>
                <SectionHeading
                    eyebrow="Notre méthode"
                    title={
                        <>
                            Un parcours clair, en <span className="accent">{steps.length} étapes</span>
                        </>
                    }
                    intro="Vous savez toujours où en est votre dossier, ce qu'il reste à faire et pourquoi."
                    action={<TextLink href="/processus">Découvrir le processus</TextLink>}
                />

                <div ref={ref} className="relative mt-20">
                    {/* Ligne qui se remplit au défilement */}
                    <div className="absolute top-6 right-0 left-0 hidden h-px bg-line lg:block">
                        <motion.div style={{ scaleX: scrollYProgress }} className="h-px origin-left bg-sky" />
                    </div>
                    <div className="absolute top-0 bottom-0 left-6 w-px bg-line lg:hidden">
                        <motion.div style={{ scaleY: scrollYProgress }} className="h-full w-px origin-top bg-sky" />
                    </div>

                    <Stagger className="grid gap-10 lg:grid-cols-5 lg:gap-8" delay={0.12}>
                        {steps.map((step, i) => (
                            <StaggerItem key={step.title} className="relative grid grid-cols-[3rem_1fr] gap-5 lg:block">
                                <div className="relative z-10 flex size-12 items-center justify-center rounded-full bg-white font-display text-sm font-semibold ring-1 ring-line tabular-nums">
                                    {pad(i + 1)}
                                </div>
                                <div className="lg:mt-8">
                                    <h3 className="font-display text-xl font-semibold tracking-[-0.03em]">{step.title}</h3>
                                    <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{step.description}</p>
                                </div>
                            </StaggerItem>
                        ))}
                    </Stagger>
                </div>
            </Container>
        </section>
    );
}

/* ------------------------------------------------------------------ */

function TestimonialsSection({ testimonials }: { testimonials: Testimonial[] }) {
    return (
        <section className="bg-mist py-24 sm:py-32">
            <Container>
                <SectionHeading
                    eyebrow="Témoignages"
                    align="center"
                    title={
                        <>
                            Ils sont partis <span className="accent">avec nous</span>
                        </>
                    }
                    intro="Des projets accompagnés de la première question jusqu'au départ."
                />
                <Stagger className="mt-16 grid gap-5 md:grid-cols-2">
                    {testimonials.map((t) => (
                        <StaggerItem key={t.id}>
                            <TestimonialCard testimonial={t} />
                        </StaggerItem>
                    ))}
                </Stagger>
            </Container>
        </section>
    );
}
