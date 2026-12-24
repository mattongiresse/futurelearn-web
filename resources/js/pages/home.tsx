import { Head, usePage } from '@inertiajs/react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { Award, Eye, MessagesSquare, type LucideIcon } from 'lucide-react';
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { DestinationCard, ServiceCard } from '@/components/cards';
import { ChatCard } from '@/components/chat-card';
import { CtaBand } from '@/components/cta-band';
import { FaqSection } from '@/components/faq';
import { HeroVisual } from '@/components/hero-visual';
import { ParallaxImage } from '@/components/parallax-image';
import { Reveal, RevealWords, Stagger, StaggerItem } from '@/components/reveal';
import { ScrollText } from '@/components/scroll-text';
import { StepDot } from '@/components/step-dot';
import { Button, Container, SectionHeading, TextLink } from '@/components/ui';
import { easeOutExpo } from '@/lib/motion';
import { cn, flagUrl, inCountry } from '@/lib/utils';
import type { Destination, FaqItem, Service, TextItem } from '@/types';

type HomeProps = {
    destinations: Destination[];
    services: Service[];
    whyUs: TextItem[];
    process: TextItem[];
    faq: FaqItem[];
};

export default function Home({ destinations, services, whyUs, process, faq }: HomeProps) {
    return (
        <>
            <Head title="Agence d'immigration à Yaoundé" />
            <Hero destinations={destinations} services={services.length} />
            <Intro />
            <ServicesSection services={services} />
            <DestinationsSection destinations={destinations} />
            <WhyUsSection items={whyUs} />
            <ProcessSection steps={process} />
            <FaqSection items={faq} className="pt-8 sm:pt-12" />
            <CtaBand />
        </>
    );
}

/* ------------------------------------------------------------------ */

const ROTATION_MS = 3400;

/** Fait défiler les destinations ; un clic sur un drapeau choisit la destination et relance le minuteur. */
function useRotation(length: number) {
    const reduce = useReducedMotion();
    const [index, setIndex] = useState(0);
    const [cycle, setCycle] = useState(0);

    useEffect(() => {
        if (reduce || length < 2) return;
        const id = window.setInterval(() => setIndex((i) => (i + 1) % length), ROTATION_MS);
        return () => window.clearInterval(id);
    }, [reduce, length, cycle]);

    const select = useCallback((i: number) => {
        setIndex(i);
        setCycle((c) => c + 1);
    }, []);

    return [index, select] as const;
}

function Hero({ destinations, services }: { destinations: Destination[]; services: number }) {
    const { site } = usePage().props;
    const reduce = useReducedMotion();
    const [index, select] = useRotation(destinations.length);
    const current = destinations[index];

    const ref = useRef<HTMLElement>(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
    const textY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
    const visualY = useTransform(scrollYProgress, [0, 1], ['0%', '8%']);

    if (!current) return null;

    return (
        <section ref={ref} className="relative overflow-hidden pt-32 pb-16 sm:pt-40 lg:flex lg:min-h-[min(100svh,58rem)] lg:items-center lg:pt-32 lg:pb-16">
            <Container>
                <div className="grid items-center gap-16 lg:grid-cols-12 lg:gap-10">
                    <motion.div style={reduce ? undefined : { y: textY }} className="lg:col-span-6">
                        <h1 className="text-[clamp(2.6rem,5.6vw,4.9rem)] leading-[1.02] font-medium tracking-[-0.045em]">
                            <span className="sr-only">
                                Votre avenir commence à l'étranger : {site.name} vous accompagne dans votre projet d'immigration.
                            </span>
                            <span aria-hidden className="block">
                                <MaskLine delay={0.1}>Votre avenir</MaskLine>
                                <MaskLine delay={0.18}>commence</MaskLine>
                                <MaskLine delay={0.26}>
                                    <span className="relative inline-flex h-[1.12em] overflow-x-visible overflow-y-clip align-top whitespace-nowrap">
                                        <AnimatePresence mode="popLayout" initial={false}>
                                            <motion.span
                                                key={current.id}
                                                className="inline-block text-accent"
                                                initial={{ y: '105%' }}
                                                animate={{ y: 0 }}
                                                exit={{ y: '-105%' }}
                                                transition={{ duration: 0.85, ease: easeOutExpo }}
                                            >
                                                {inCountry(current.name, current.country_code)}
                                            </motion.span>
                                        </AnimatePresence>
                                    </span>
                                </MaskLine>
                            </span>
                        </h1>

                        <FadeIn delay={0.55}>
                            <p className="lead mt-7 max-w-lg">
                                Études, travail, famille ou installation durable : nous préparons votre dossier avec vous, pièce par pièce, et vous
                                suivons jusqu'au départ.
                            </p>
                        </FadeIn>

                        <FadeIn delay={0.65} className="mt-9 flex flex-wrap gap-3">
                            <Button href="/contact">Demander une consultation</Button>
                            <Button href="/processus" variant="light" icon={false}>
                                Comment ça marche ?
                            </Button>
                        </FadeIn>

                        {/* Sélecteur de destinations : suit la rotation, cliquable */}
                        <FadeIn delay={0.8} className="mt-12 flex flex-wrap items-center gap-x-5 gap-y-3">
                            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Choisir une destination">
                                {destinations.map((d, i) => (
                                    <button
                                        key={d.id}
                                        type="button"
                                        onClick={() => select(i)}
                                        aria-label={d.name}
                                        aria-pressed={i === index}
                                        className={cn(
                                            'relative rounded-full p-0.5 ring-[1.5px] transition-all duration-500 ease-out-expo',
                                            i === index ? 'ring-accent' : 'opacity-60 ring-transparent grayscale-[40%] hover:opacity-100 hover:grayscale-0',
                                        )}
                                    >
                                        <img src={flagUrl(d.country_code, 40)} alt="" className="size-6 rounded-full object-cover" />
                                    </button>
                                ))}
                            </div>
                            <p className="text-sm text-muted">
                                <span className="font-medium text-ink">{destinations.length} destinations</span>, {services} services, un seul
                                interlocuteur
                            </p>
                        </FadeIn>
                    </motion.div>

                    <motion.div style={reduce ? undefined : { y: visualY }} className="lg:col-span-6 lg:pl-8">
                        <HeroVisual destinations={destinations} index={index} />
                    </motion.div>
                </div>
            </Container>
        </section>
    );
}

/** Ligne de titre qui monte depuis sous son masque. */
function MaskLine({ children, delay }: { children: ReactNode; delay: number }) {
    const reduce = useReducedMotion();

    return (
        <span className="-mb-[0.12em] block overflow-hidden pb-[0.12em]">
            <motion.span
                className="block"
                initial={{ y: reduce ? 0 : '110%' }}
                animate={{ y: 0 }}
                transition={{ duration: 1.1, ease: easeOutExpo, delay }}
            >
                {children}
            </motion.span>
        </span>
    );
}

function FadeIn({ children, delay, className }: { children: ReactNode; delay: number; className?: string }) {
    return (
        <motion.div className={className} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: easeOutExpo, delay }}>
            {children}
        </motion.div>
    );
}

/* ------------------------------------------------------------------ */

function Intro() {
    return (
        <section className="py-24 sm:py-36">
            <Container>
                <div className="mx-auto max-w-4xl">
                    <ScrollText
                        className="text-[clamp(1.55rem,3vw,2.6rem)] leading-[1.2] font-medium tracking-[-0.035em]"
                        text="FUTURELEARN AND SERVICES est une agence d'immigration basée à Yaoundé. Études, travail, famille ou installation durable : nous préparons votre dossier avec vous, pièce par pièce, jusqu'au départ."
                    />
                    <Reveal className="mt-10">
                        <TextLink href="/a-propos">Découvrir l'agence</TextLink>
                    </Reveal>
                </div>
            </Container>
        </section>
    );
}

/* ------------------------------------------------------------------ */

function ServicesSection({ services }: { services: Service[] }) {
    const featured = services.filter((s) => s.is_featured).slice(0, 4);

    return (
        <section className="panel bg-white py-20 sm:py-28">
            <Container>
                <SectionHeading
                    title="Un accompagnement pour chaque projet"
                    intro="Des démarches claires, un dossier soigné et un interlocuteur qui vous connaît."
                    action={<TextLink href="/services">Voir les {services.length} services</TextLink>}
                />
                <Stagger className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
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
    return (
        <section className="py-24 sm:py-32">
            <Container>
                <SectionHeading
                    title="Nos destinations"
                    intro="Chaque pays a ses règles. Nous les connaissons, et nous préparons votre dossier en conséquence."
                />
                <Stagger className="mt-14 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-5 lg:grid-cols-4" delay={0.06}>
                    {destinations.map((d) => (
                        <StaggerItem key={d.id}>
                            <DestinationCard destination={d} />
                        </StaggerItem>
                    ))}
                </Stagger>
            </Container>
        </section>
    );
}

/* ------------------------------------------------------------------ */

const whyIcons: LucideIcon[] = [Award, MessagesSquare, Eye];

function WhyUsSection({ items }: { items: TextItem[] }) {
    return (
        <section className="panel relative overflow-hidden bg-sky py-20 sm:py-28">
            <Container className="relative">
                <div className="grid items-center gap-16 lg:grid-cols-12 lg:gap-10">
                    <div className="lg:col-span-6">
                        <RevealWords
                            as="h2"
                            inView
                            className="h-section"
                            words={"Un accompagnement humain, du premier conseil jusqu'au départ".split(' ')}
                        />
                        <Reveal delay={0.15}>
                            <p className="lead mt-6 max-w-lg text-ink-soft/80">
                                Une seule équipe suit votre dossier de bout en bout : vous savez toujours qui contacter, et où vous en êtes.
                            </p>
                        </Reveal>

                        <Stagger className="mt-10 space-y-3" delay={0.1}>
                            {items.map((item, i) => {
                                const Icon = whyIcons[i % whyIcons.length];
                                return (
                                    <StaggerItem
                                        key={item.title}
                                        className="group flex gap-5 rounded-[1.5rem] bg-white/50 p-5 ring-1 ring-white/70 transition-all duration-500 ease-out-expo hover:translate-x-1 hover:bg-white sm:p-6"
                                    >
                                        <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white text-accent transition-all duration-500 ease-out-expo group-hover:-rotate-6 group-hover:bg-ink group-hover:text-white">
                                            <Icon className="size-5" strokeWidth={1.6} />
                                        </span>
                                        <div>
                                            <h3 className="text-lg font-medium tracking-[-0.02em]">{item.title}</h3>
                                            <p className="mt-1.5 text-[0.95rem] leading-relaxed text-ink-soft/75">{item.description}</p>
                                        </div>
                                    </StaggerItem>
                                );
                            })}
                        </Stagger>
                    </div>

                    <div className="relative pb-10 lg:col-span-5 lg:col-start-8 lg:pb-0">
                        <ParallaxImage
                            src="/images/heroes/equipe.webp"
                            alt="L'équipe FUTURELEARN"
                            reveal
                            className="aspect-[4/5] rounded-[1.75rem]"
                            imgClassName="object-[50%_30%]"
                        />
                        <Reveal delay={0.4} y={40} className="absolute right-3 -bottom-2 left-3 sm:right-auto sm:left-auto sm:-left-6 sm:w-[20rem] lg:bottom-10 lg:-left-16">
                            <ChatCard />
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
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 55%'] });

    return (
        <section className="py-24 sm:py-32">
            <Container>
                <SectionHeading
                    title={`Un parcours clair, en ${steps.length} étapes`}
                    intro="Vous savez toujours où en est votre dossier, ce qu'il reste à faire et pourquoi."
                    action={<TextLink href="/processus">Voir le processus</TextLink>}
                />

                <div ref={ref} className="relative mt-16">
                    <div className="absolute top-5 right-[10%] left-0 hidden h-px bg-line lg:block">
                        <motion.div style={{ scaleX: scrollYProgress }} className="h-px origin-left bg-ink" />
                    </div>

                    <Stagger className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6" delay={0.1}>
                        {steps.map((step, i) => (
                            <StaggerItem key={step.title} className="relative">
                                <StepDot progress={scrollYProgress} at={steps.length > 1 ? (i / (steps.length - 1)) * 0.98 : 0} index={i} />
                                <h3 className="mt-6 text-lg font-medium tracking-[-0.02em]">{step.title}</h3>
                                <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{step.description}</p>
                            </StaggerItem>
                        ))}
                    </Stagger>
                </div>
            </Container>
        </section>
    );
}
