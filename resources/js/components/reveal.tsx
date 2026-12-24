import { motion, useReducedMotion, type HTMLMotionProps } from 'motion/react';
import { Fragment, type ReactNode } from 'react';
import { easeOutExpo, fadeUp, stagger } from '@/lib/motion';

type RevealProps = HTMLMotionProps<'div'> & {
    delay?: number;
    y?: number;
    children: ReactNode;
};

/** Apparition douce (fondu + montée) quand l'élément entre dans l'écran. */
export function Reveal({ delay = 0, y = 28, children, ...props }: RevealProps) {
    const reduce = useReducedMotion();

    return (
        <motion.div
            initial={{ opacity: 0, y: reduce ? 0 : y }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.9, ease: easeOutExpo, delay }}
            {...props}
        >
            {children}
        </motion.div>
    );
}

/** Conteneur qui fait apparaître ses <StaggerItem> l'un après l'autre. */
export function Stagger({ children, delay = 0.08, ...props }: HTMLMotionProps<'div'> & { delay?: number }) {
    return (
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.15 }} variants={stagger(delay)} {...props}>
            {children}
        </motion.div>
    );
}

export function StaggerItem({ children, ...props }: HTMLMotionProps<'div'>) {
    return (
        <motion.div variants={fadeUp} {...props}>
            {children}
        </motion.div>
    );
}

/**
 * Titre dont les mots montent un à un, masqués par leur ligne.
 * `words` accepte des chaînes ou des éléments (ex. un mot en italique).
 */
export function RevealWords({
    words,
    className,
    delay = 0,
    as = 'h1',
    inView = false,
}: {
    words: ReactNode[];
    className?: string;
    delay?: number;
    as?: 'h1' | 'h2';
    /** Joue l'animation quand le titre entre dans l'écran (et non au chargement). */
    inView?: boolean;
}) {
    const Tag = motion[as];
    const reduce = useReducedMotion();
    const trigger = inView ? { whileInView: 'show', viewport: { once: true, amount: 0.5 } } : { animate: 'show' };

    return (
        <Tag className={className} initial="hidden" {...trigger} variants={stagger(0.06, delay)}>
            {words.map((word, i) => (
                <Fragment key={i}>
                    <span className="-mb-[0.2em] inline-block overflow-hidden pb-[0.2em] align-top">
                        <motion.span
                            className="inline-block"
                            variants={{
                                hidden: { y: reduce ? 0 : '110%', opacity: reduce ? 0 : 1 },
                                show: { y: 0, opacity: 1, transition: { duration: 1.1, ease: easeOutExpo } },
                            }}
                        >
                            {word}
                        </motion.span>
                    </span>
                    {i < words.length - 1 && ' '}
                </Fragment>
            ))}
        </Tag>
    );
}
