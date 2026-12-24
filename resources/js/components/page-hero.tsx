import { Link, usePage } from '@inertiajs/react';
import { motion, useMotionTemplate, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useRef, type ReactNode } from 'react';
import { easeOutExpo } from '@/lib/motion';
import { isActive, navigation } from './header';
import { RevealWords } from './reveal';
import { Container } from './ui';

type PageHeroProps = {
    title: string;
    intro: string;
    image?: string;
    imageAlt?: string;
    /** Libellé du fil d'Ariane (déduit du menu si absent). */
    crumb?: string;
    children?: ReactNode;
};

/**
 * En-tête des pages intérieures : fil d'Ariane, titre, introduction,
 * puis photo panoramique qui s'élargit jusqu'aux bords pendant le défilement.
 */
export function PageHero({ title, intro, image, imageAlt = '', crumb, children }: PageHeroProps) {
    const { url } = usePage();
    const label = crumb ?? navigation.find((item) => item.href !== '/' && isActive(url, item.href))?.label ?? title;

    return (
        <section className="relative overflow-hidden pt-36 sm:pt-44">
            <Container>
                <Breadcrumb label={label} />

                <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
                    <RevealWords words={title.split(' ')} className="h-display lg:col-span-8" delay={0.1} />
                    <motion.div
                        className="lg:col-span-4 lg:pb-3"
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, ease: easeOutExpo, delay: 0.45 }}
                    >
                        <p className="lead">{intro}</p>
                        {children}
                    </motion.div>
                </div>
            </Container>

            {image && <HeroImage src={image} alt={imageAlt} />}
        </section>
    );
}

/** Fil d'Ariane animé : Accueil — page en cours. */
export function Breadcrumb({ label }: { label: string }) {
    return (
        <motion.nav
            aria-label="Fil d'Ariane"
            className="mb-7 flex items-center gap-3 text-sm text-muted"
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: easeOutExpo }}
        >
            <Link href="/" className="transition-colors hover:text-ink">
                Accueil
            </Link>
            <motion.span
                aria-hidden
                className="h-px w-6 origin-left bg-ink/25"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.8, ease: easeOutExpo, delay: 0.2 }}
            />
            <span aria-current="page" className="text-ink">
                {label}
            </span>
        </motion.nav>
    );
}

function HeroImage({ src, alt }: { src: string; alt: string }) {
    const ref = useRef<HTMLDivElement>(null);
    const reduce = useReducedMotion();

    // S'élargit des marges du conteneur jusqu'aux bords du panneau
    const { scrollYProgress: grow } = useScroll({ target: ref, offset: ['start 95%', 'start 25%'] });
    const side = useTransform(grow, [0, 1], [7, 0]);
    const radius = useTransform(grow, [0, 1], [2, 2.5]);
    const clipPath = useMotionTemplate`inset(0% ${side}% 0% ${side}% round ${radius}rem)`;

    // Léger parallaxe de la photo
    const { scrollYProgress: pass } = useScroll({ target: ref, offset: ['start end', 'end start'] });
    const y = useTransform(pass, [0, 1], ['-6%', '6%']);

    return (
        <motion.div
            className="mx-3 mt-14 sm:mx-5 sm:mt-20"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.3, ease: easeOutExpo, delay: 0.3 }}
        >
            <motion.div
                ref={ref}
                style={reduce ? undefined : { clipPath }}
                className="relative aspect-[4/3] overflow-hidden rounded-[2rem] sm:aspect-[21/9] sm:rounded-[2.5rem]"
            >
                <motion.div style={reduce ? undefined : { y }} className="absolute -inset-y-[8%] inset-x-0">
                    <motion.img
                        src={src}
                        alt={alt}
                        loading="eager"
                        fetchPriority="high"
                        initial={{ scale: reduce ? 1 : 1.25 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 2.4, ease: easeOutExpo, delay: 0.3 }}
                        className="size-full object-cover"
                    />
                </motion.div>
            </motion.div>
        </motion.div>
    );
}
