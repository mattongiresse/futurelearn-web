import { AnimatePresence, motion, useMotionValueEvent, type MotionValue } from 'motion/react';
import { Check } from 'lucide-react';
import { useState } from 'react';
import { cn, pad } from '@/lib/utils';

/**
 * Pastille numérotée d'une étape : elle se remplit et affiche une coche
 * quand la ligne de progression (liée au défilement) l'atteint.
 */
export function StepDot({ progress, at, index, className }: { progress: MotionValue<number>; at: number; index: number; className?: string }) {
    const [reached, setReached] = useState(() => progress.get() >= at);

    useMotionValueEvent(progress, 'change', (v) => setReached(v >= at));

    return (
        <span
            className={cn(
                'relative z-10 flex size-10 items-center justify-center overflow-hidden rounded-full text-sm tabular-nums ring-1 transition-all duration-500 ease-out-expo',
                reached ? 'scale-105 bg-ink text-white ring-ink' : 'bg-white text-ink ring-line',
                className,
            )}
        >
            <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                    key={reached ? 'done' : 'todo'}
                    initial={{ y: 14, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -14, opacity: 0 }}
                    transition={{ duration: 0.35 }}
                >
                    {reached ? <Check className="size-4" strokeWidth={2.2} /> : pad(index + 1)}
                </motion.span>
            </AnimatePresence>
        </span>
    );
}
