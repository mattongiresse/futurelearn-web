import { Head, usePage } from '@inertiajs/react';
import { AnimatePresence, motion, useInView, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { Compass, Eye, FileCheck2, HeartHandshake, MapPin, PlaneTakeoff, ShieldCheck, Target, type LucideIcon } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { CtaBand } from '@/components/cta-band';
import { PulseDot } from '@/components/flight-arc';
import { Breadcrumb } from '@/components/page-hero';
import { Reveal, RevealWords, Stagger, StaggerItem } from '@/components/reveal';
import { Button, Container, SectionHeading } from '@/components/ui';
import { easeOutExpo } from '@/lib/motion';
import { cn, pad } from '@/lib/utils';
import type { TextItem } from '@/types';

type AboutProps = {
    values: TextItem[];
    roles: TextItem[];
    commitments: TextItem[];
};

export default function About({ values, roles, commitments }: AboutProps) {
    return (
        <>
            <Head title="À propos" />
            <Hero />
            <Manifesto />
            <Mission roles={roles} />
            <Values values={values} />
            <Commitments items={commitments} />
            <CtaBand
                title="Parlons de votre projet"
                text="Une première consultation pour faire le point sur votre profil, vos objectifs et le parcours le plus adapté."
            />
        </>
    );
}

/* ------------------------------------------------------------------ */
/* En-tête : titre + collage de photos à vitesses de défilement différentes */

function Hero() {
    const { contact } = usePage().props.site;
    const reduce = useReducedMotion();
    const ref = useRef<HTMLElement>(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
    const slow = useTransform(scrollYProgress, [0, 1], ['0%', '-8%']);
    const fast = useTransform(scrollYProgress, [0, 1], ['0%', '-22%']);

    return (
        <section ref={ref} className="relative overflow-hidden pt-36 pb-20 sm:pt-44 sm:pb-28">
            <Container>
                <div className="grid items-center gap-16 lg:grid-cols-12 lg:gap-10">
                    <div className="lg:col-span-6">
                        <Breadcrumb label="À propos" />
                        <RevealWords words={'Une équipe engagée à vos côtés'.split(' ')} className="h-display" delay={0.1} />
                        <motion.div
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1, ease: easeOutExpo, delay: 0.5 }}
                        >
                            <p className="lead mt-7 max-w-md">
                                Nous aidons étudiants, travailleurs et familles à concrétiser leur projet à l'étranger, du premier conseil jusqu'au
                                départ, et même après.
                            </p>
                            <div className="mt-9 flex flex-wrap gap-3">
                                <Button href="/contact">Rencontrer un conseiller</Button>
                                <Button href="/processus" variant="light" icon={false}>
                                    Notre méthode
                                </Button>
                            </div>
                        </motion.div>
                    </div>

                    {/* Collage */}
                    <div className="relative aspect-[6/5] lg:col-span-6 lg:aspect-[5/5.2]">
                        <CollageImage
                            src="/images/heroes/equipe.webp"
                            alt="L'équipe FUTURELEARN"
                            className="absolute top-0 right-0 aspect-[4/5] w-[68%]"
                            imgClassName="object-[50%_30%]"
                            delay={0.2}
                            y={reduce ? undefined : slow}
                        />
                        <CollageImage
                            src="/images/heroes/aeroport.webp"
                            alt="Voyageur devant les baies vitrées d'un aéroport"
                            className="absolute bottom-0 left-0 aspect-[4/5] w-[44%] ring-[6px] ring-linen sm:ring-8"
                            imgClassName="object-[78%_50%]"
                            delay={0.4}
                            y={reduce ? undefined : fast}
                        />

                        <motion.a
                            href={contact.map_link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="absolute right-3 bottom-[11%] z-10 flex items-center gap-3 rounded-[1.25rem] bg-white/95 py-3 pr-5 pl-3 shadow-[0_24px_60px_-24px_rgba(23,25,31,0.35)] ring-1 ring-black/[0.05] backdrop-blur sm:-right-4"
                            initial={{ opacity: 0, y: 20, scale: 0.94 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            transition={{ duration: 1, ease: easeOutExpo, delay: 1 }}
                            whileHover={{ y: -3 }}
                        >
                            <span className="flex size-10 items-center justify-center rounded-full bg-sky text-accent">
                                <MapPin className="size-4.5" strokeWidth={1.8} />
                            </span>
                            <span className="leading-tight">
                                <span className="flex items-center gap-2 text-sm font-medium">
                                    Basée à Yaoundé <PulseDot className="text-[#25D366]" />
                                </span>
                                <span className="text-xs text-muted">{contact.address}</span>
                            </span>
                        </motion.a>
                    </div>
                </div>
            </Container>
        </section>
    );
}

function CollageImage({
    src,
    alt,
    className,
    imgClassName,
    delay,
    y,
}: {
    src: string;
    alt: string;
    className?: string;
    imgClassName?: string;
    delay: number;
    y?: MotionValue<string>;
}) {
    const reduce = useReducedMotion();

    return (
        <motion.div style={y ? { y } : undefined} className={cn('overflow-hidden rounded-[1.75rem] bg-sky sm:rounded-[2rem]', className)}>
            <motion.div
                className="size-full"
                initial={reduce ? false : { clipPath: 'inset(100% 0% 0% 0%)' }}
                animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
                transition={{ duration: 1.4, ease: easeOutExpo, delay }}
            >
                <motion.img
                    src={src}
                    alt={alt}
                    loading="eager"
                    initial={reduce ? false : { scale: 1.3 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 2.2, ease: easeOutExpo, delay }}
                    className={cn('size-full object-cover', imgClassName)}
                />
            </motion.div>
        </motion.div>
    );
}

/* ------------------------------------------------------------------ */
/* Manifeste : les mots s'éclairent au défilement, avec des photos dans le texte */

type Token = string | { src: string; alt: string };

const manifesto: Token[] = [
    'Nous',
    'accompagnons',
    { src: '/images/services/visa_etudiant.webp', alt: 'Étudiante' },
    'étudiants,',
    { src: '/images/services/visa_travail.webp', alt: 'Professionnel' },
    'travailleurs',
    'et',
    { src: '/images/services/regroupement_familial.webp', alt: 'Famille' },
    'familles',
    'vers',
    'une',
    'nouvelle',
    'vie',
    'à',
    "l'étranger,",
    'avec',
    'rigueur,',
    'transparence',
    'et',
    'un',
    'suivi',
    'attentif.',
];

function Manifesto() {
    const ref = useRef<HTMLParagraphElement>(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 50%'] });

    return (
        <section className="pb-24 sm:pb-36">
            <Container>
                <p
                    ref={ref}
                    className="mx-auto max-w-5xl text-center text-[clamp(1.8rem,4.2vw,3.6rem)] leading-[1.18] font-medium tracking-[-0.04em]"
                >
                    {manifesto.map((token, i) => (
                        <ManifestoToken key={i} token={token} progress={scrollYProgress} range={[i / manifesto.length, (i + 1) / manifesto.length]} />
                    ))}
                </p>
            </Container>
        </section>
    );
}

function ManifestoToken({ token, progress, range }: { token: Token; progress: MotionValue<number>; range: [number, number] }) {
    const opacity = useTransform(progress, range, [0.15, 1]);
    const scale = useTransform(progress, range, [0.4, 1]);

    if (typeof token === 'string') {
        return (
            <>
                <motion.span style={{ opacity }}>{token}</motion.span>{' '}
            </>
        );
    }

    return (
        <>
            <motion.span style={{ scale }} className="relative -top-[0.06em] inline-block h-[0.78em] w-[1.6em] overflow-hidden rounded-full align-middle">
                <img src={token.src} alt={token.alt} loading="lazy" className="size-full object-cover" />
            </motion.span>{' '}
        </>
    );
}

/* ------------------------------------------------------------------ */
/* Mission + ce que nous faisons concrètement */

const roleIcons: LucideIcon[] = [Compass, FileCheck2, PlaneTakeoff];

function Mission({ roles }: { roles: TextItem[] }) {
    return (
        <section className="panel bg-white py-20 sm:py-28">
            <Container>
                <RevealWords
                    as="h2"
                    inView
                    className="h-section max-w-5xl"
                    words={"Notre mission : faciliter vos démarches d'immigration avec expertise, clarté et un accompagnement humain.".split(' ')}
                />

                <Stagger className="mt-20 grid gap-12 md:grid-cols-3 md:gap-8" delay={0.12}>
                    {roles.map((role, i) => {
                        const Icon = roleIcons[i % roleIcons.length];
                        return (
                            <StaggerItem key={role.title} className="group">
                                <div className="relative h-px bg-line">
                                    <motion.div
                                        className="absolute inset-0 origin-left bg-ink"
                                        initial={{ scaleX: 0 }}
                                        whileInView={{ scaleX: 1 }}
                                        viewport={{ once: true, amount: 1 }}
                                        transition={{ duration: 1.2, ease: easeOutExpo, delay: 0.2 + i * 0.15 }}
                                    />
                                </div>
                                <div className="mt-7 flex items-center justify-between">
                                    <span className="text-sm text-muted tabular-nums">{pad(i + 1)}</span>
                                    <span className="flex size-11 items-center justify-center rounded-full bg-linen transition-all duration-500 ease-out-expo group-hover:-rotate-6 group-hover:bg-ink group-hover:text-white">
                                        <Icon className="size-5" strokeWidth={1.6} />
                                    </span>
                                </div>
                                <h3 className="mt-8 text-[1.9rem] leading-none font-medium tracking-[-0.035em]">{role.title}</h3>
                                <p className="mt-4 leading-relaxed text-muted">{role.description}</p>
                            </StaggerItem>
                        );
                    })}
                </Stagger>
            </Container>
        </section>
    );
}

/* ------------------------------------------------------------------ */
/* Valeurs : la photo collante change selon la valeur lue */

const valueIcons: LucideIcon[] = [ShieldCheck, Eye, HeartHandshake, Target];
const valueImages = [
    { src: '/images/heroes/passeport.webp', alt: "Passeport et carte d'embarquement préparés avec soin" },
    { src: '/images/heroes/hublot.webp', alt: "Vue dégagée depuis le hublot d'un avion" },
    { src: '/images/heroes/equipe.webp', alt: "L'équipe FUTURELEARN", position: 'object-[50%_30%]' },
    { src: '/images/heroes/coucher_soleil.webp', alt: 'Voyageurs face aux pistes au lever du soleil' },
];

function Values({ values }: { values: TextItem[] }) {
    const [active, setActive] = useState(0);
    const current = values[active];

    return (
        <section className="py-24 sm:py-32">
            <Container>
                <SectionHeading title="Ce qui guide chaque dossier" intro="Quatre valeurs simples, à chaque rendez-vous et à chaque message." />

                <div className="mt-16 grid gap-12 lg:grid-cols-12">
                    <div className="hidden lg:col-span-5 lg:block">
                        <div className="sticky top-32 aspect-[4/5] overflow-hidden rounded-[2rem] bg-sky">
                            {values.map((value, i) => {
                                const image = valueImages[i % valueImages.length];
                                return (
                                    <motion.img
                                        key={value.title}
                                        src={image.src}
                                        alt={i === active ? image.alt : ''}
                                        aria-hidden={i !== active}
                                        loading="lazy"
                                        initial={false}
                                        animate={{ opacity: i === active ? 1 : 0, scale: i === active ? 1 : 1.08 }}
                                        transition={{ opacity: { duration: 0.8 }, scale: { duration: 1.6, ease: easeOutExpo } }}
                                        className={cn('absolute inset-0 size-full object-cover', image.position)}
                                    />
                                );
                            })}
                            <div className="absolute inset-x-5 bottom-5 flex items-center justify-between rounded-full bg-white/90 py-2.5 pr-5 pl-2.5 backdrop-blur">
                                <span className="relative flex items-center gap-3 overflow-y-clip text-sm font-medium">
                                    <span className="flex size-8 items-center justify-center rounded-full bg-ink text-xs text-white tabular-nums">
                                        {pad(active + 1)}
                                    </span>
                                    <AnimatePresence mode="popLayout" initial={false}>
                                        <motion.span
                                            key={current?.title}
                                            initial={{ y: 16, opacity: 0 }}
                                            animate={{ y: 0, opacity: 1 }}
                                            exit={{ y: -16, opacity: 0 }}
                                            transition={{ duration: 0.5, ease: easeOutExpo }}
                                        >
                                            {current?.title}
                                        </motion.span>
                                    </AnimatePresence>
                                </span>
                                <span className="text-xs text-muted tabular-nums">/ {pad(values.length)}</span>
                            </div>
                        </div>
                    </div>

                    <div className="lg:col-span-6 lg:col-start-7">
                        {values.map((value, i) => (
                            <ValueRow key={value.title} value={value} index={i} active={i === active} onActive={setActive} />
                        ))}
                    </div>
                </div>
            </Container>
        </section>
    );
}

function ValueRow({ value, index, active, onActive }: { value: TextItem; index: number; active: boolean; onActive: (i: number) => void }) {
    const ref = useRef<HTMLDivElement>(null);
    const inCenter = useInView(ref, { margin: '-45% 0px -45% 0px' });
    const Icon = valueIcons[index % valueIcons.length];
    const image = valueImages[index % valueImages.length];
    const activate = useCallback(() => onActive(index), [onActive, index]);

    useEffect(() => {
        if (inCenter) activate();
    }, [inCenter, activate]);

    return (
        <div ref={ref} onMouseEnter={activate} className="border-t border-line py-12 first:border-t-0 first:pt-0 lg:py-20">
            {/* Photo dans le fil sur mobile ; la photo collante est réservée aux grands écrans */}
            <Reveal className="mb-8 aspect-[16/10] overflow-hidden rounded-[1.5rem] lg:hidden">
                <img src={image.src} alt={image.alt} loading="lazy" className={cn('size-full object-cover', image.position)} />
            </Reveal>

            <div className="flex items-center gap-4">
                <span
                    className={cn(
                        'flex size-11 items-center justify-center rounded-full transition-all duration-500 ease-out-expo',
                        active ? 'bg-ink text-white' : 'bg-white text-ink ring-1 ring-line',
                    )}
                >
                    <Icon className="size-5" strokeWidth={1.6} />
                </span>
                <span className="text-sm text-muted tabular-nums">{pad(index + 1)}</span>
            </div>
            <h3
                className={cn(
                    'mt-6 text-[clamp(2rem,3.6vw,3.2rem)] leading-[1.02] font-medium tracking-[-0.04em] transition-colors duration-500',
                    active ? 'text-ink' : 'text-ink lg:text-ink/30',
                )}
            >
                {value.title}
            </h3>
            <p className={cn('lead mt-4 max-w-md transition-opacity duration-500', active ? 'opacity-100' : 'lg:opacity-70')}>{value.description}</p>
        </div>
    );
}

/* ------------------------------------------------------------------ */
/* Engagements */

function Commitments({ items }: { items: TextItem[] }) {
    return (
        <section className="panel bg-white py-20 sm:py-28">
            <Container>
                <div className="grid gap-12 lg:grid-cols-12">
                    <div className="lg:col-span-4">
                        <Reveal className="lg:sticky lg:top-36">
                            <h2 className="h-section">Nos engagements envers vous</h2>
                            <p className="lead mt-5 max-w-sm">Ce que vous pouvez attendre de nous, dès le premier rendez-vous.</p>
                        </Reveal>
                    </div>

                    <ol className="lg:col-span-7 lg:col-start-6">
                        {items.map((item, i) => (
                            <motion.li
                                key={item.title}
                                className="group relative grid grid-cols-[2.75rem_1fr] gap-4 py-9 sm:grid-cols-[4rem_1fr] sm:py-11"
                                initial={{ opacity: 0, y: 24 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.5 }}
                                transition={{ duration: 0.9, ease: easeOutExpo }}
                            >
                                {/* Filet qui se trace à l'apparition */}
                                <span aria-hidden className="absolute inset-x-0 top-0 h-px bg-line">
                                    <motion.span
                                        className="absolute inset-0 origin-left bg-ink"
                                        initial={{ scaleX: 0 }}
                                        whileInView={{ scaleX: 1 }}
                                        viewport={{ once: true, amount: 1 }}
                                        transition={{ duration: 1.4, ease: easeOutExpo, delay: 0.15 }}
                                    />
                                </span>
                                <span className="pt-2 text-sm text-muted tabular-nums transition-colors duration-300 group-hover:text-ink">{pad(i + 1)}</span>
                                <div>
                                    <h3 className="text-[clamp(1.6rem,2.6vw,2.25rem)] leading-tight font-medium tracking-[-0.035em] transition-transform duration-500 ease-out-expo group-hover:translate-x-1.5">
                                        {item.title}
                                    </h3>
                                    <p className="mt-3 max-w-lg leading-relaxed text-muted">{item.description}</p>
                                </div>
                            </motion.li>
                        ))}
                    </ol>
                </div>
            </Container>
        </section>
    );
}
