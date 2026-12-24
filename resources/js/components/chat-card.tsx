import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react';
import { CheckCheck } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { easeOutExpo } from '@/lib/motion';
import { cn } from '@/lib/utils';
import { WhatsAppIcon } from './whatsapp-fab';

/**
 * Exemple de conversation WhatsApp avec un conseiller, jouée en boucle
 * tant que la carte est visible : question, saisie, réponse.
 */
export function ChatCard({ className }: { className?: string }) {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { amount: 0.6 });
    const reduce = useReducedMotion();
    const [stage, setStage] = useState(reduce ? 3 : 0);

    useEffect(() => {
        if (reduce || !inView) return;

        const timers = [
            window.setTimeout(() => setStage(1), 500),
            window.setTimeout(() => setStage(2), 1500),
            window.setTimeout(() => setStage(3), 3200),
        ];
        const loop = window.setInterval(() => {
            setStage(0);
            timers.push(window.setTimeout(() => setStage(1), 500));
            timers.push(window.setTimeout(() => setStage(2), 1500));
            timers.push(window.setTimeout(() => setStage(3), 3200));
        }, 9000);

        return () => {
            timers.forEach(window.clearTimeout);
            window.clearInterval(loop);
        };
    }, [inView, reduce]);

    const bubble = { initial: { opacity: 0, y: 10, scale: 0.96 }, animate: { opacity: 1, y: 0, scale: 1 }, exit: { opacity: 0 }, transition: { duration: 0.5, ease: easeOutExpo } };

    return (
        <div ref={ref} className={cn('rounded-[1.5rem] bg-white p-4 shadow-[0_24px_60px_-24px_rgba(23,25,31,0.35)] ring-1 ring-black/[0.05]', className)}>
            <div className="flex items-center gap-3 border-b border-line pb-3">
                <span className="flex size-9 items-center justify-center rounded-full bg-[#25D366] text-white">
                    <WhatsAppIcon className="size-4.5" />
                </span>
                <div className="leading-tight">
                    <p className="text-sm font-medium">Votre conseiller</p>
                    <p className="text-xs text-muted">Suivi de dossier sur WhatsApp</p>
                </div>
            </div>

            <div className="relative flex min-h-[9.5rem] flex-col justify-end gap-2 pt-3 text-[0.85rem] leading-snug">
                <AnimatePresence mode="popLayout">
                    {stage >= 1 && (
                        <motion.p key="question" {...bubble} className="max-w-[85%] self-end rounded-2xl rounded-br-md bg-mint px-3.5 py-2">
                            Bonjour, où en est mon dossier ?
                        </motion.p>
                    )}
                    {stage === 2 && (
                        <motion.div key="typing" {...bubble} className="flex gap-1 self-start rounded-2xl rounded-bl-md bg-linen px-3.5 py-3" aria-label="Le conseiller écrit">
                            {[0, 1, 2].map((i) => (
                                <motion.span
                                    key={i}
                                    className="size-1.5 rounded-full bg-ink/40"
                                    animate={{ y: [0, -3, 0] }}
                                    transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.15 }}
                                />
                            ))}
                        </motion.div>
                    )}
                    {stage >= 3 && (
                        <motion.p key="answer" {...bubble} className="max-w-[90%] self-start rounded-2xl rounded-bl-md bg-linen px-3.5 py-2">
                            Bonjour ! Votre dossier est complet et déposé. Prochaine étape : le rendez-vous biométrique, je vous envoie les détails.
                            <span className="mt-1 flex items-center justify-end gap-1 text-[0.7rem] text-muted">
                                <CheckCheck className="size-3.5 text-accent" /> Lu
                            </span>
                        </motion.p>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
