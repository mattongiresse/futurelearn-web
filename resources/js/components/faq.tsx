import { AnimatePresence, motion } from 'motion/react';
import { Plus } from 'lucide-react';
import { useState } from 'react';
import { easeOutExpo } from '@/lib/motion';
import { cn } from '@/lib/utils';
import type { FaqItem } from '@/types';
import { Reveal, Stagger, StaggerItem } from './reveal';
import { Container, TextLink } from './ui';

/** Questions fréquentes en accordéon : une réponse ouverte à la fois. */
export function FaqSection({ items, className }: { items: FaqItem[]; className?: string }) {
    const [open, setOpen] = useState<number | null>(0);

    return (
        <section className={cn('py-24 sm:py-32', className)}>
            <Container>
                <div className="grid gap-12 lg:grid-cols-12">
                    <div className="lg:col-span-4">
                        <Reveal className="lg:sticky lg:top-36">
                            <h2 className="h-section">Questions fréquentes</h2>
                            <p className="lead mt-5">Vous ne trouvez pas votre réponse ? Écrivez-nous : un conseiller vous répond personnellement.</p>
                            <TextLink href="/contact" className="mt-7">
                                Poser une question
                            </TextLink>
                        </Reveal>
                    </div>

                    <Stagger className="border-t border-line lg:col-span-7 lg:col-start-6" delay={0.05}>
                        {items.map((item, i) => {
                            const isOpen = open === i;
                            const panelId = `faq-reponse-${i}`;

                            return (
                                <StaggerItem key={item.question} className="border-b border-line">
                                    <h3>
                                        <button
                                            type="button"
                                            aria-expanded={isOpen}
                                            aria-controls={panelId}
                                            onClick={() => setOpen(isOpen ? null : i)}
                                            className="group flex w-full items-center justify-between gap-6 py-6 text-left"
                                        >
                                            <span className="text-lg font-medium tracking-[-0.02em] transition-colors group-hover:text-accent sm:text-xl">
                                                {item.question}
                                            </span>
                                            <span
                                                className={cn(
                                                    'flex size-9 shrink-0 items-center justify-center rounded-full transition-colors duration-300',
                                                    isOpen ? 'bg-ink text-white' : 'bg-white text-ink ring-1 ring-line group-hover:bg-sky',
                                                )}
                                            >
                                                <Plus className={cn('size-4 transition-transform duration-500 ease-out-expo', isOpen && 'rotate-45')} strokeWidth={1.8} />
                                            </span>
                                        </button>
                                    </h3>
                                    <AnimatePresence initial={false}>
                                        {isOpen && (
                                            <motion.div
                                                id={panelId}
                                                role="region"
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: 'auto', opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                transition={{ duration: 0.55, ease: easeOutExpo }}
                                                className="overflow-hidden"
                                            >
                                                <p className="max-w-2xl pr-12 pb-7 leading-relaxed text-muted">{item.answer}</p>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </StaggerItem>
                            );
                        })}
                    </Stagger>
                </div>
            </Container>
        </section>
    );
}
