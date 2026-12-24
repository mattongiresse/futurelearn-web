import { Head } from '@inertiajs/react';
import { motion, useScroll } from 'motion/react';
import { useRef } from 'react';
import { CtaBand } from '@/components/cta-band';
import { PageHero } from '@/components/page-hero';
import { Reveal } from '@/components/reveal';
import { Button, Container, Eyebrow } from '@/components/ui';
import { pad } from '@/lib/utils';
import type { TextItem } from '@/types';

export default function Process({ steps }: { steps: TextItem[] }) {
    const ref = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 70%'] });

    return (
        <>
            <Head title="Notre processus" />

            <PageHero
                eyebrow="Notre méthodologie"
                title={['Comment', 'ça', <span key="a" className="accent text-sky">marche ?</span>]}
                intro={`Un accompagnement clair, transparent et structuré en ${steps.length} étapes pour sécuriser votre projet.`}
                image="/images/heroes/coucher_soleil.webp"
                imageAlt="Voyageurs face aux pistes d'un aéroport au lever du soleil"
            />

            <section className="py-24 sm:py-32">
                <Container>
                    <div className="grid gap-16 lg:grid-cols-12">
                        <div className="lg:col-span-4">
                            <div className="lg:sticky lg:top-32">
                                <Reveal>
                                    <Eyebrow>Étape par étape</Eyebrow>
                                    <h2 className="display-md mt-5">
                                        Un seul interlocuteur, <span className="accent">du début à la fin</span>
                                    </h2>
                                    <p className="mt-6 text-lg leading-relaxed text-muted">
                                        À chaque étape, vous savez ce que nous faisons, ce qu'il vous reste à fournir et ce qui vient ensuite.
                                    </p>
                                    <Button href="/contact" className="mt-8">
                                        Commencer maintenant
                                    </Button>
                                </Reveal>
                            </div>
                        </div>

                        <div ref={ref} className="relative lg:col-span-7 lg:col-start-6">
                            {/* Fil de progression */}
                            <div className="absolute top-2 bottom-2 left-[1.6rem] w-px bg-line sm:left-[2.1rem]">
                                <motion.div style={{ scaleY: scrollYProgress }} className="h-full w-px origin-top bg-sky" />
                            </div>

                            <ol className="space-y-6">
                                {steps.map((step, i) => (
                                    <Step key={step.title} step={step} index={i} last={i === steps.length - 1} />
                                ))}
                            </ol>
                        </div>
                    </div>
                </Container>
            </section>

            <CtaBand
                title={
                    <>
                        Prêt pour
                        <br />
                        l'étape <span className="accent">01</span> ?
                    </>
                }
                text="Planifiez votre consultation initiale avec notre équipe : nous étudions votre situation et vous proposons le meilleur parcours."
            />
        </>
    );
}

function Step({ step, index, last }: { step: TextItem; index: number; last: boolean }) {
    return (
        <motion.li
            className="relative grid grid-cols-[3.2rem_1fr] gap-5 sm:grid-cols-[4.2rem_1fr] sm:gap-8"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
            <motion.div
                className="relative z-10 flex size-[3.2rem] items-center justify-center rounded-full bg-white font-display text-sm font-semibold ring-1 ring-line tabular-nums sm:size-[4.2rem] sm:text-base"
                initial={{ backgroundColor: '#ffffff' }}
                whileInView={{ backgroundColor: last ? '#ffe433' : '#ffffff' }}
                viewport={{ once: true, amount: 1 }}
                transition={{ delay: 0.3, duration: 0.6 }}
            >
                {pad(index + 1)}
            </motion.div>
            <div className="group rounded-[1.75rem] bg-mist p-7 transition-colors duration-500 hover:bg-sky-soft sm:p-10">
                <div className="flex items-start justify-between gap-6">
                    <h3 className="font-display text-2xl font-semibold tracking-[-0.03em] sm:text-[1.75rem]">{step.title}</h3>
                    <span className="font-display text-5xl leading-none font-semibold tracking-[-0.05em] text-ink/[0.07] sm:text-6xl">{pad(index + 1)}</span>
                </div>
                <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">{step.description}</p>
            </div>
        </motion.li>
    );
}
