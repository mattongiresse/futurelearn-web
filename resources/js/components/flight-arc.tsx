import { motion, useReducedMotion } from 'motion/react';
import { useId } from 'react';
import { cn } from '@/lib/utils';

/** Silhouette d'avion, nez vers la droite (repère 24 × 24). */
export function PlaneGlyph({ size = 24, className }: { size?: number; className?: string }) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden>
            <path
                transform="rotate(90 12 12)"
                fill="currentColor"
                d="M12 2c.8 0 1.5.7 1.5 1.5V9l7.5 4.5V15l-7.5-2.2V18l2 1.5V21L12 20l-3.5 1v-1.5l2-1.5v-5.2L3 15v-1.5L10.5 9V3.5C10.5 2.7 11.2 2 12 2z"
            />
        </svg>
    );
}

type FlightArcProps = {
    /** Tracé SVG de la trajectoire. */
    d: string;
    viewBox: string;
    className?: string;
    /** Durée d'un vol, en secondes. */
    duration?: number;
    planeSize?: number;
    strokeWidth?: number;
    dash?: string;
    planeClassName?: string;
    preserveAspectRatio?: string;
};

/**
 * Trajectoire en pointillés qui se dessine à l'apparition,
 * puis un avion qui la parcourt en boucle.
 */
export function FlightArc({
    d,
    viewBox,
    className,
    duration = 6,
    planeSize = 24,
    strokeWidth = 1.5,
    dash = '4 6',
    planeClassName,
    preserveAspectRatio,
}: FlightArcProps) {
    const reduce = useReducedMotion();
    const id = `arc-${useId().replace(/[^a-zA-Z0-9]/g, '')}`;

    return (
        <svg viewBox={viewBox} fill="none" className={className} preserveAspectRatio={preserveAspectRatio} aria-hidden>
            <defs>
                <mask id={id} maskUnits="userSpaceOnUse">
                    <motion.path
                        d={d}
                        stroke="white"
                        strokeWidth={strokeWidth * 6}
                        strokeLinecap="round"
                        initial={{ pathLength: reduce ? 1 : 0 }}
                        whileInView={{ pathLength: 1 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 1.6, ease: [0.65, 0, 0.35, 1] }}
                    />
                </mask>
            </defs>

            <path d={d} stroke="currentColor" strokeWidth={strokeWidth} strokeDasharray={dash} strokeLinecap="round" mask={`url(#${id})`} />

            {!reduce && (
                <g className={planeClassName}>
                    <animateMotion dur={`${duration}s`} repeatCount="indefinite" rotate="auto" path={d} />
                    <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.08;0.9;1" dur={`${duration}s`} repeatCount="indefinite" />
                    <g transform={`translate(${-planeSize / 2} ${-planeSize / 2})`}>
                        <PlaneGlyph size={planeSize} />
                    </g>
                </g>
            )}
        </svg>
    );
}

/** Petit point pulsant (départ, étape en cours). */
export function PulseDot({ className }: { className?: string }) {
    return (
        <span className={cn('relative flex size-2', className)}>
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-current opacity-50" />
            <span className="relative inline-flex size-2 rounded-full bg-current" />
        </span>
    );
}
