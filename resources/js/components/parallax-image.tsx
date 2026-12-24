import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { easeOutExpo } from '@/lib/motion';
import { cn } from '@/lib/utils';

type ParallaxImageProps = {
    src: string;
    alt: string;
    className?: string;
    imgClassName?: string;
    /** Amplitude du décalage, en pourcentage de la hauteur. */
    strength?: number;
    /** Dévoilement de l'image (rideau qui s'ouvre) à l'apparition. */
    reveal?: boolean;
    priority?: boolean;
};

/** Image qui glisse légèrement au défilement, dans un cadre arrondi. */
export function ParallaxImage({ src, alt, className, imgClassName, strength = 12, reveal = false, priority = false }: ParallaxImageProps) {
    const ref = useRef<HTMLDivElement>(null);
    const reduce = useReducedMotion();
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
    const y = useTransform(scrollYProgress, [0, 1], [`-${strength}%`, `${strength}%`]);

    return (
        <motion.div
            ref={ref}
            className={cn('relative overflow-hidden', className)}
            initial={reveal && !reduce ? { clipPath: 'inset(12% 8% 12% 8% round 2rem)' } : false}
            whileInView={reveal ? { clipPath: 'inset(0% 0% 0% 0% round 2rem)' } : undefined}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.4, ease: easeOutExpo }}
        >
            <motion.img
                src={src}
                alt={alt}
                loading={priority ? 'eager' : 'lazy'}
                fetchPriority={priority ? 'high' : 'auto'}
                style={reduce ? undefined : { y, scale: 1 + strength / 50 }}
                className={cn('absolute inset-0 size-full object-cover', imgClassName)}
            />
        </motion.div>
    );
}
