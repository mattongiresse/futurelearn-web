import type { Transition, Variants } from 'motion/react';

/** Courbe de sortie douce, utilisée partout pour un rythme cohérent. */
export const easeOutExpo = [0.16, 1, 0.3, 1] as const;

export const baseTransition: Transition = { duration: 0.9, ease: easeOutExpo };

export const fadeUp: Variants = {
    hidden: { opacity: 0, y: 28 },
    show: { opacity: 1, y: 0, transition: baseTransition },
};

export const stagger = (delay = 0.08, delayChildren = 0): Variants => ({
    hidden: {},
    show: { transition: { staggerChildren: delay, delayChildren } },
});
