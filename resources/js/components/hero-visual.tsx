import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Check } from 'lucide-react';
import type { ReactNode } from 'react';
import { easeOutExpo } from '@/lib/motion';
import { cn, flagUrl } from '@/lib/utils';
import type { Destination } from '@/types';
import { FlightArc, PulseDot } from './flight-arc';

/** Photo de la destination en cours, en fondu enchaîné, avec cartes flottantes. */
export function HeroVisual({ destinations, index }: { destinations: Destination[]; index: number }) {
    const current = destinations[index];

    return (
        <div className="relative">
            <motion.div
                className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-sky sm:aspect-square lg:aspect-[4/5]"
                initial={{ clipPath: 'inset(8% 8% 8% 8% round 2rem)', opacity: 0 }}
                animate={{ clipPath: 'inset(0% 0% 0% 0% round 2rem)', opacity: 1 }}
                transition={{ duration: 1.6, ease: easeOutExpo, delay: 0.25 }}
            >
                {destinations.map((d, i) => (
                    <motion.img
                        key={d.id}
                        src={d.image}
                        alt={i === index ? `${d.city}, ${d.name}` : ''}
                        aria-hidden={i !== index}
                        loading={i < 2 ? 'eager' : 'lazy'}
                        initial={false}
                        animate={{ opacity: i === index ? 1 : 0, scale: i === index ? 1 : 1.1 }}
                        transition={{ opacity: { duration: 1.1, ease: 'easeInOut' }, scale: { duration: 3.6, ease: 'easeOut' } }}
                        className="absolute inset-0 size-full object-cover"
                    />
                ))}
                <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/45 to-transparent" />

                {/* Ville en cours */}
                <div className="absolute bottom-5 left-5 overflow-x-visible overflow-y-clip whitespace-nowrap text-white sm:bottom-7 sm:left-7">
                    <AnimatePresence mode="popLayout" initial={false}>
                        <motion.p
                            key={current.id}
                            initial={{ y: '100%', opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: '-100%', opacity: 0 }}
                            transition={{ duration: 0.8, ease: easeOutExpo }}
                            className="flex items-center gap-2.5 text-lg font-medium tracking-[-0.02em] sm:text-xl"
                        >
                            <img src={flagUrl(current.country_code, 40)} alt="" className="size-5 rounded-full object-cover ring-2 ring-white/70" />
                            {current.city}, {current.name}
                        </motion.p>
                    </AnimatePresence>
                </div>
            </motion.div>

            <Floating className="absolute top-5 -left-2 w-[15.5rem] sm:top-10 sm:-left-8 sm:w-[17.5rem]" delay={1} float={0}>
                <FlightCard city={current.city} code={current.country_code} />
            </Floating>

            <Floating className="absolute -right-2 bottom-20 w-[14.5rem] sm:-right-6 sm:bottom-24 sm:w-[16rem]" delay={1.2} float={1.5}>
                <TrackingCard runKey={current.id} />
            </Floating>
        </div>
    );
}

/** Carte qui entre en glissant puis flotte doucement. */
function Floating({ children, className, delay, float }: { children: ReactNode; className?: string; delay: number; float: number }) {
    const reduce = useReducedMotion();

    return (
        <motion.div
            className={cn('z-10', className)}
            initial={{ opacity: 0, y: 24, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1, ease: easeOutExpo, delay }}
        >
            <motion.div
                animate={reduce ? undefined : { y: [0, -8, 0] }}
                transition={{ duration: 6, ease: 'easeInOut', repeat: Infinity, delay: float }}
                className="rounded-[1.25rem] bg-white/90 p-4 shadow-[0_24px_60px_-24px_rgba(23,25,31,0.35)] ring-1 ring-black/[0.05] backdrop-blur-xl"
            >
                {children}
            </motion.div>
        </motion.div>
    );
}

/** Carte d'embarquement : Yaoundé vers la ville en cours, avion animé. */
function FlightCard({ city, code }: { city: string; code: string }) {
    return (
        <div>
            <div className="flex items-center justify-between text-[0.7rem] text-muted">
                <span>Départ</span>
                <span className="flex items-center gap-1.5 text-accent">
                    <PulseDot /> Votre projet
                </span>
                <span>Arrivée</span>
            </div>
            <div className="mt-2 flex items-end justify-between gap-2">
                <div>
                    <p className="text-[0.95rem] font-medium tracking-[-0.02em]">Yaoundé</p>
                    <p className="mt-0.5 flex items-center gap-1 text-[0.7rem] text-muted">
                        <img src={flagUrl('cm', 40)} alt="" className="size-3 rounded-full object-cover" /> CM
                    </p>
                </div>
                <FlightArc
                    d="M6 30 Q60 -6 114 30"
                    viewBox="0 0 120 36"
                    duration={3.2}
                    planeSize={12}
                    strokeWidth={1.2}
                    dash="2.5 4"
                    className="mb-1 h-8 flex-1 text-ink/35"
                    planeClassName="text-accent"
                />
                <div className="text-right">
                    <div className="relative overflow-hidden">
                        <AnimatePresence mode="popLayout" initial={false}>
                            <motion.p
                                key={city}
                                initial={{ y: '100%' }}
                                animate={{ y: 0 }}
                                exit={{ y: '-100%' }}
                                transition={{ duration: 0.6, ease: easeOutExpo }}
                                className="text-[0.95rem] font-medium tracking-[-0.02em]"
                            >
                                {city}
                            </motion.p>
                        </AnimatePresence>
                    </div>
                    <p className="relative mt-0.5 flex items-center justify-end gap-1 text-[0.7rem] text-muted uppercase">
                        <img src={flagUrl(code, 40)} alt="" className="size-3 rounded-full object-cover" /> {code}
                    </p>
                </div>
            </div>
        </div>
    );
}

const trackingSteps = ['Consultation', 'Étude de faisabilité', 'Dossier complet', 'Dépôt et suivi'];

/** Suivi du dossier : les étapes se cochent une à une (rejoué à chaque destination). */
function TrackingCard({ runKey }: { runKey: number }) {
    const reduce = useReducedMotion();
    const step = 0.45;

    return (
        <div>
            <div className="flex items-center justify-between">
                <p className="text-[0.8rem] font-medium">Suivi du dossier</p>
                <span className="text-[0.7rem] text-muted">en temps réel</span>
            </div>
            <div className="mt-3 h-1 overflow-hidden rounded-full bg-linen">
                <motion.div
                    key={runKey}
                    className="h-full origin-left rounded-full bg-accent"
                    initial={{ scaleX: reduce ? 1 : 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: trackingSteps.length * step, ease: 'linear', delay: 0.3 }}
                />
            </div>
            <ul key={runKey} className="mt-3 space-y-2">
                {trackingSteps.map((label, i) => (
                    <li key={label} className="flex items-center gap-2.5 text-[0.8rem]">
                        <motion.span
                            className="flex size-4.5 items-center justify-center rounded-full"
                            initial={reduce ? false : { backgroundColor: 'rgba(23,25,31,0.08)', color: 'rgba(255,255,255,0)' }}
                            animate={{ backgroundColor: '#17191f', color: '#ffffff' }}
                            transition={{ duration: 0.3, delay: 0.3 + (i + 1) * step }}
                        >
                            <Check className="size-3" strokeWidth={3} />
                        </motion.span>
                        <motion.span
                            initial={reduce ? false : { color: '#6e717b' }}
                            animate={{ color: '#17191f' }}
                            transition={{ duration: 0.3, delay: 0.3 + (i + 1) * step }}
                        >
                            {label}
                        </motion.span>
                    </li>
                ))}
            </ul>
        </div>
    );
}
