import { motion } from 'motion/react';
import type { ReactNode } from 'react';
import { easeOutExpo } from '@/lib/motion';
import { ParallaxImage } from './parallax-image';
import { RevealWords } from './reveal';
import { Container, Eyebrow } from './ui';

type PageHeroProps = {
    eyebrow: string;
    /** Mots du titre ; un élément peut être un mot mis en valeur. */
    title: ReactNode[];
    intro: string;
    image: string;
    imageAlt: string;
    children?: ReactNode;
};

/** En-tête des pages intérieures : grand titre puis photo panoramique. */
export function PageHero({ eyebrow, title, intro, image, imageAlt, children }: PageHeroProps) {
    return (
        <section className="relative pt-32 sm:pt-40">
            <Container>
                <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
                    <div className="lg:col-span-8">
                        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: easeOutExpo }}>
                            <Eyebrow>{eyebrow}</Eyebrow>
                        </motion.div>
                        <RevealWords words={title} className="display-xl mt-6" delay={0.1} />
                    </div>
                    <motion.div
                        className="lg:col-span-4 lg:pb-3"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, ease: easeOutExpo, delay: 0.5 }}
                    >
                        <p className="text-lg leading-relaxed text-muted">{intro}</p>
                        {children}
                    </motion.div>
                </div>

                <motion.div
                    className="mt-14 sm:mt-20"
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.3, ease: easeOutExpo, delay: 0.35 }}
                >
                    <ParallaxImage src={image} alt={imageAlt} priority className="aspect-[16/10] rounded-[1.75rem] sm:aspect-[21/9] sm:rounded-[2rem]" />
                </motion.div>
            </Container>
        </section>
    );
}
