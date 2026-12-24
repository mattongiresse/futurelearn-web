import { Head } from '@inertiajs/react';
import { motion, useScroll } from 'motion/react';
import { useRef } from 'react';
import { CtaBand } from '@/components/cta-band';
import { FaqSection } from '@/components/faq';
import { PageHero } from '@/components/page-hero';
import { Reveal } from '@/components/reveal';
import { StepDot } from '@/components/step-dot';
import { Button, Container } from '@/components/ui';
import { easeOutExpo } from '@/lib/motion';
import type { FaqItem, TextItem } from '@/types';

export default function Process({ steps, faq }: { steps: TextItem[]; faq: FaqItem[] }) {
    const ref = useRef<HTMLOListElement>(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start 60%', 'end 60%'] });

    return (
        <>
            <Head title="Notre processus" />

            <PageHero
                title="Comment ça marche ?"
                intro={`Un accompagnement clair, transparent et structuré en ${steps.length} étapes pour sécuriser votre projet.`}
                image="/images/heroes/coucher_soleil.webp"
                imageAlt="Voyageurs face aux pistes d'un aéroport au lever du soleil"
            />

            <section className="py-24 sm:py-32">
                <Container>
                    <div className="grid gap-14 lg:grid-cols-12">
                        <div className="lg:col-span-4">
                            <Reveal className="lg:sticky lg:top-36">
                                <h2 className="h-section">Un seul interlocuteur, du début à la fin</h2>
                                <p className="lead mt-5">À chaque étape, vous savez ce que nous faisons, ce qu'il vous reste à fournir et ce qui vient ensuite.</p>
                                <Button href="/contact" className="mt-8">
                                    Commencer maintenant
                                </Button>
                            </Reveal>
                        </div>

                        <ol ref={ref} className="relative lg:col-span-7 lg:col-start-6">
                            <div className="absolute top-0 bottom-0 left-5 w-px bg-line">
                                <motion.div style={{ scaleY: scrollYProgress }} className="h-full w-px origin-top bg-ink" />
                            </div>
                            {steps.map((step, i) => (
                                <motion.li
                                    key={step.title}
                                    className="relative grid grid-cols-[2.5rem_1fr] gap-6 pb-14 last:pb-0 sm:gap-8"
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.5 }}
                                    transition={{ duration: 0.9, ease: easeOutExpo }}
                                >
                                    <StepDot progress={scrollYProgress} at={i / steps.length} index={i} />
                                    <div className="pt-1.5">
                                        <h3 className="text-[1.6rem] leading-tight font-medium tracking-[-0.03em]">{step.title}</h3>
                                        <p className="lead mt-3 max-w-xl">{step.description}</p>
                                    </div>
                                </motion.li>
                            ))}
                        </ol>
                    </div>
                </Container>
            </section>

            <FaqSection items={faq} className="pt-4 sm:pt-8" />

            <CtaBand
                title="Prêt pour l'étape 01 ?"
                text="Planifiez votre consultation initiale : nous étudions votre situation et vous proposons le meilleur parcours."
            />
        </>
    );
}
