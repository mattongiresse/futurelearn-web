import { Link, usePage } from '@inertiajs/react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { easeOutExpo } from '@/lib/motion';
import { cn, whatsappUrl } from '@/lib/utils';
import { Logo } from './logo';
import { Button } from './ui';
import { useSmoothScroll } from './smooth-scroll';

export const navigation = [
    { label: 'Accueil', href: '/' },
    { label: 'À propos', href: '/a-propos' },
    { label: 'Services', href: '/services' },
    { label: 'Processus', href: '/processus' },
    { label: 'Contact', href: '/contact' },
];

export function isActive(currentUrl: string, href: string) {
    const path = currentUrl.split('?')[0];
    return href === '/' ? path === '/' : path.startsWith(href);
}

export function Header() {
    const { url, props } = usePage();
    const { contact } = props.site;
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [hidden, setHidden] = useState(false);
    const { scrollY } = useScroll();
    const lenis = useSmoothScroll();

    useMotionValueEvent(scrollY, 'change', (y) => {
        const previous = scrollY.getPrevious() ?? 0;
        setScrolled(y > 24);
        setHidden(y > 320 && y > previous && !open);
    });

    // Fermer le menu mobile à chaque navigation
    useEffect(() => setOpen(false), [url]);

    useEffect(() => {
        if (open) lenis?.stop();
        else lenis?.start();
    }, [open, lenis]);

    return (
        <>
            <motion.header
                initial={{ y: -100 }}
                animate={{ y: hidden ? -100 : 0 }}
                transition={{ duration: 0.6, ease: easeOutExpo }}
                className="fixed inset-x-0 top-0 z-50"
            >
                <div
                    className={cn(
                        'transition-all duration-500',
                        scrolled && !open ? 'border-b border-line/70 bg-white/80 backdrop-blur-xl backdrop-saturate-150' : 'border-b border-transparent',
                    )}
                >
                    <div className="container-site flex h-[4.75rem] items-center justify-between gap-6">
                        <Logo tone={open ? 'light' : 'dark'} className="relative z-10" />

                        <nav className="hidden items-center gap-1 rounded-full p-1 lg:flex" aria-label="Navigation principale">
                            {navigation.map((item) => {
                                const active = isActive(url, item.href);
                                return (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        prefetch
                                        className={cn(
                                            'relative rounded-full px-4 py-2 text-[0.92rem] font-medium transition-colors duration-300',
                                            active ? 'text-ink' : 'text-ink/55 hover:text-ink',
                                        )}
                                    >
                                        {active && (
                                            <motion.span
                                                layoutId="nav-pill"
                                                className="absolute inset-0 rounded-full bg-mist ring-1 ring-line"
                                                transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                                            />
                                        )}
                                        <span className="relative">{item.label}</span>
                                    </Link>
                                );
                            })}
                        </nav>

                        <div className="flex items-center gap-2">
                            <Button href="/contact" variant="dark" className="hidden sm:inline-flex">
                                Consultation
                            </Button>
                            <button
                                type="button"
                                onClick={() => setOpen((v) => !v)}
                                className={cn(
                                    'relative z-10 flex size-11 items-center justify-center rounded-full transition-colors lg:hidden',
                                    open ? 'bg-white text-ink' : 'bg-ink text-white',
                                )}
                                aria-expanded={open}
                                aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
                            >
                                <span className="relative block h-3 w-[1.1rem]">
                                    <span
                                        className={cn(
                                            'absolute left-0 h-[1.5px] w-full rounded bg-current transition-all duration-500 ease-out-expo',
                                            open ? 'top-1/2 -translate-y-1/2 rotate-45' : 'top-0',
                                        )}
                                    />
                                    <span
                                        className={cn(
                                            'absolute left-0 h-[1.5px] w-full rounded bg-current transition-all duration-500 ease-out-expo',
                                            open ? 'top-1/2 -translate-y-1/2 -rotate-45' : 'top-full -translate-y-full',
                                        )}
                                    />
                                </span>
                            </button>
                        </div>
                    </div>
                </div>
            </motion.header>

            <AnimatePresence>
                {open && (
                    <motion.div
                        className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-ink text-white lg:hidden"
                        initial={{ clipPath: 'circle(0% at calc(100% - 2.75rem) 2.4rem)' }}
                        animate={{ clipPath: 'circle(150% at calc(100% - 2.75rem) 2.4rem)' }}
                        exit={{ clipPath: 'circle(0% at calc(100% - 2.75rem) 2.4rem)' }}
                        transition={{ duration: 0.8, ease: easeOutExpo }}
                    >
                        <div aria-hidden className="pointer-events-none absolute -top-40 -right-40 size-[28rem] rounded-full bg-sky/25 blur-3xl" />
                        <nav className="container-site relative mt-28 flex flex-col" aria-label="Navigation mobile">
                            {navigation.map((item, i) => (
                                <motion.div
                                    key={item.href}
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.7, ease: easeOutExpo, delay: 0.15 + i * 0.05 }}
                                >
                                    <Link
                                        href={item.href}
                                        className="flex items-baseline justify-between border-b border-white/10 py-5"
                                    >
                                        <span
                                            className={cn(
                                                'font-display text-4xl font-semibold tracking-[-0.04em]',
                                                isActive(url, item.href) ? 'text-sun' : 'text-white',
                                            )}
                                        >
                                            {item.label}
                                        </span>
                                        <span className="text-xs text-white/35 tabular-nums">0{i + 1}</span>
                                    </Link>
                                </motion.div>
                            ))}
                        </nav>
                        <motion.div
                            className="container-site relative mt-auto grid gap-4 pt-10 pb-10 text-sm text-white/60"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.5, duration: 0.6 }}
                        >
                            <a href={`mailto:${contact.email}`} className="hover:text-white">{contact.email}</a>
                            <a href={`tel:${contact.phone}`} className="hover:text-white">{contact.phone_display}</a>
                            <a
                                href={whatsappUrl(contact.whatsapp, contact.whatsapp_message)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-2 inline-flex w-fit items-center gap-2 rounded-full bg-[#25D366] px-5 py-3 font-medium text-ink"
                            >
                                Écrire sur WhatsApp <ArrowUpRight className="size-4" />
                            </a>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
