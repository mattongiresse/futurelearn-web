import { usePage } from '@inertiajs/react';
import { motion, useScroll, useTransform } from 'motion/react';
import { useRef, type ReactNode } from 'react';
import { whatsappUrl } from '@/lib/utils';
import { Reveal } from './reveal';
import { Button, Container } from './ui';
import { WhatsAppIcon } from './whatsapp-fab';

type CtaBandProps = {
    title?: ReactNode;
    text?: string;
};

/** Grand bandeau jaune "soleil" d'appel à l'action, en bas des pages. */
export function CtaBand({
    title = (
        <>
            Prêt à démarrer
            <br />
            votre <span className="accent">projet</span> ?
        </>
    ),
    text = "Contactez-nous dès aujourd'hui pour une première consultation. Nous étudions votre profil et vous proposons le parcours le plus adapté.",
}: CtaBandProps) {
    const { contact } = usePage().props.site;
    const ref = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
    const rotate = useTransform(scrollYProgress, [0, 1], [-25, 25]);
    const x = useTransform(scrollYProgress, [0, 1], ['10%', '-10%']);

    return (
        <section className="py-20 sm:py-28">
            <Container>
                <div ref={ref} className="relative isolate overflow-hidden rounded-[2rem] bg-sun px-6 py-16 sm:rounded-[2.5rem] sm:px-14 sm:py-24">
                    {/* Motif du logo : rayures diagonales bleues */}
                    <motion.div aria-hidden style={{ rotate, x }} className="absolute -right-24 -bottom-40 -z-10 size-[30rem] sm:-right-10 sm:size-[36rem]">
                        <svg viewBox="0 0 200 200" className="size-full text-sky">
                            <defs>
                                <clipPath id="cta-circle">
                                    <circle cx="100" cy="100" r="100" />
                                </clipPath>
                            </defs>
                            <g clipPath="url(#cta-circle)" stroke="currentColor" strokeWidth="7">
                                {Array.from({ length: 14 }).map((_, i) => (
                                    <line key={i} x1={-40 + i * 22} y1="220" x2={80 + i * 22} y2="-20" />
                                ))}
                            </g>
                        </svg>
                    </motion.div>
                    <div aria-hidden className="absolute -top-20 -left-20 -z-10 size-72 rounded-full bg-white/40 blur-3xl" />

                    <Reveal className="max-w-2xl">
                        <h2 className="display-lg text-ink">{title}</h2>
                        <p className="mt-6 max-w-lg text-lg leading-relaxed text-ink/70">{text}</p>
                        <div className="mt-10 flex flex-wrap gap-3">
                            <Button href="/contact" variant="dark" size="lg">
                                Prendre rendez-vous
                            </Button>
                            <Button
                                href={whatsappUrl(contact.whatsapp, contact.whatsapp_message)}
                                external
                                variant="light"
                                size="lg"
                                icon={<WhatsAppIcon className="size-[1.1rem] text-[#1fbe5a]" />}
                            >
                                WhatsApp
                            </Button>
                        </div>
                    </Reveal>
                </div>
            </Container>
        </section>
    );
}
