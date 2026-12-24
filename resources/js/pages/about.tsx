import { Head } from '@inertiajs/react';
import { Eye, HeartHandshake, ShieldCheck, Target, type LucideIcon } from 'lucide-react';
import { CtaBand } from '@/components/cta-band';
import { PageHero } from '@/components/page-hero';
import { ParallaxImage } from '@/components/parallax-image';
import { Reveal, Stagger, StaggerItem } from '@/components/reveal';
import { ScrollText } from '@/components/scroll-text';
import { Container, Eyebrow, SectionHeading } from '@/components/ui';
import { pad } from '@/lib/utils';
import type { TextItem } from '@/types';

const valueIcons: LucideIcon[] = [ShieldCheck, Eye, HeartHandshake, Target];

export default function About({ values }: { values: TextItem[] }) {
    return (
        <>
            <Head title="À propos" />

            <PageHero
                eyebrow="À propos"
                title={['Une', 'équipe', 'engagée', <span key="a" className="accent text-sky">à vos côtés.</span>]}
                intro="Votre partenaire de confiance pour l'immigration : du premier conseil jusqu'au départ, et même après."
                image="/images/heroes/equipe.webp"
                imageAlt="L'équipe FUTURELEARN autour d'une table de travail"
            />

            {/* Qui sommes-nous */}
            <section className="py-24 sm:py-36">
                <Container>
                    <div className="grid gap-10 lg:grid-cols-12">
                        <Reveal className="lg:col-span-3">
                            <Eyebrow>Qui sommes-nous ?</Eyebrow>
                        </Reveal>
                        <div className="lg:col-span-9">
                            <ScrollText
                                className="font-display text-[clamp(1.6rem,3.2vw,2.75rem)] leading-[1.15] font-medium tracking-[-0.035em]"
                                text="FUTURELEARN AND SERVICES est une agence d'immigration dédiée à accompagner chacun dans la réalisation de ses projets d'études, de travail ou d'installation à l'étranger."
                            />
                            <Reveal className="mt-12 grid gap-8 text-lg leading-relaxed text-muted sm:grid-cols-2">
                                <p>
                                    Nous mettons un point d'honneur à offrir un service transparent, professionnel et personnalisé. Chaque dossier est
                                    traité avec rigueur et un suivi attentif.
                                </p>
                                <p>
                                    Basée à Yaoundé, notre équipe vous reçoit, vous conseille et reste joignable sur WhatsApp à chaque étape de votre
                                    projet.
                                </p>
                            </Reveal>
                        </div>
                    </div>
                </Container>
            </section>

            {/* Mission */}
            <section className="relative overflow-hidden bg-ink py-24 text-white sm:py-32">
                <div aria-hidden className="pointer-events-none absolute top-1/2 -right-40 size-[34rem] -translate-y-1/2 rounded-full bg-sun/15 blur-[130px]" />
                <Container className="relative">
                    <div className="grid items-center gap-14 lg:grid-cols-12">
                        <div className="lg:col-span-6">
                            <Reveal>
                                <Eyebrow tone="light">Notre mission</Eyebrow>
                                <p className="display-md mt-6">
                                    Faciliter les démarches d'immigration en apportant <span className="accent text-sun">expertise</span>, clarté et
                                    accompagnement humain à chaque étape du parcours.
                                </p>
                            </Reveal>
                        </div>
                        <Reveal delay={0.1} className="lg:col-span-5 lg:col-start-8">
                            <ParallaxImage
                                src="/images/heroes/aeroport.webp"
                                alt="Voyageur attendant son vol devant les baies vitrées d'un aéroport"
                                reveal
                                className="aspect-[4/5] rounded-[2rem]"
                                imgClassName="object-[78%_50%]"
                            />
                        </Reveal>
                    </div>
                </Container>
            </section>

            {/* Valeurs */}
            <section className="py-24 sm:py-32">
                <Container>
                    <SectionHeading
                        eyebrow="Nos valeurs"
                        title={
                            <>
                                Ce qui guide <span className="accent">chaque</span> dossier
                            </>
                        }
                        intro="Quatre engagements simples, que vous retrouverez à chaque rendez-vous et à chaque message."
                    />
                    <Stagger className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                        {values.map((value, i) => {
                            const Icon = valueIcons[i % valueIcons.length];
                            return (
                                <StaggerItem
                                    key={value.title}
                                    className="group relative flex min-h-[20rem] flex-col overflow-hidden rounded-[1.75rem] bg-mist p-8 transition-colors duration-500 hover:bg-ink"
                                >
                                    <div className="flex items-start justify-between">
                                        <span className="flex size-14 items-center justify-center rounded-2xl bg-white text-ink transition-colors duration-500 group-hover:bg-sun">
                                            <Icon className="size-6" strokeWidth={1.6} />
                                        </span>
                                        <span className="font-display text-sm font-semibold text-ink/30 tabular-nums transition-colors duration-500 group-hover:text-white/40">
                                            {pad(i + 1)}
                                        </span>
                                    </div>
                                    <h3 className="mt-auto font-display text-2xl font-semibold tracking-[-0.03em] transition-colors duration-500 group-hover:text-white">
                                        {value.title}
                                    </h3>
                                    <p className="mt-3 leading-relaxed text-muted transition-colors duration-500 group-hover:text-white/65">
                                        {value.description}
                                    </p>
                                </StaggerItem>
                            );
                        })}
                    </Stagger>
                </Container>
            </section>

            <CtaBand />
        </>
    );
}
