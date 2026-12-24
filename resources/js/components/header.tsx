import { Link, usePage } from '@inertiajs/react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react';
import { useEffect, useState } from 'react';
import { easeOutExpo } from '@/lib/motion';
import { cn, whatsappUrl } from '@/lib/utils';
import { Logo } from './logo';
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

/** Barre de navigation flottante, en pastille. */
export function Header() {
    const { url, props } = usePage();
    const { contact } = props.site;
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const { scrollY } = useScroll();
    const lenis = useSmoothScroll();

    useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 12));

    useEffect(() => setOpen(false), [url]);

    useEffect(() => {
        if (open) lenis?.stop();
        else lenis?.start();
    }, [open, lenis]);

    return (
        <motion.header
            className="fixed inset-x-0 top-3 z-50 px-3 sm:top-5"
            initial={{ y: -30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.9, ease: easeOutExpo }}
        >
            <div
                className={cn(
                    'mx-auto flex max-w-5xl items-center justify-between rounded-full py-2 pr-2 pl-4 ring-1 backdrop-blur-xl transition-all duration-500',
                    scrolled || open
                        ? 'bg-white/85 shadow-[0_10px_40px_-14px_rgba(23,25,31,0.22)] ring-black/[0.06]'
                        : 'bg-white/60 shadow-none ring-black/[0.04]',
                )}
            >
                <Logo />

                <nav className="hidden items-center md:flex" aria-label="Navigation principale">
                    {navigation.map((item) => {
                        const active = isActive(url, item.href);
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                prefetch
                                className={cn(
                                    'relative rounded-full px-4 py-2 text-[0.9rem] transition-colors duration-300',
                                    active ? 'text-ink' : 'text-muted hover:text-ink',
                                )}
                            >
                                {active && (
                                    <motion.span
                                        layoutId="nav-active"
                                        className="absolute inset-0 rounded-full bg-linen"
                                        transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                                    />
                                )}
                                <span className="relative">{item.label}</span>
                            </Link>
                        );
                    })}
                </nav>

                <div className="flex items-center gap-1.5">
                    <Link
                        href="/contact"
                        prefetch
                        className="hidden h-10 items-center rounded-full bg-ink px-5 text-[0.88rem] font-medium text-white transition-colors hover:bg-ink-soft sm:inline-flex"
                    >
                        Prendre rendez-vous
                    </Link>
                    <button
                        type="button"
                        onClick={() => setOpen((v) => !v)}
                        className="flex size-10 items-center justify-center rounded-full bg-linen md:hidden"
                        aria-expanded={open}
                        aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
                    >
                        <span className="relative block h-2.5 w-4">
                            <span
                                className={cn(
                                    'absolute left-0 h-[1.5px] w-full rounded bg-ink transition-all duration-500 ease-out-expo',
                                    open ? 'top-1/2 -translate-y-1/2 rotate-45' : 'top-0',
                                )}
                            />
                            <span
                                className={cn(
                                    'absolute left-0 h-[1.5px] w-full rounded bg-ink transition-all duration-500 ease-out-expo',
                                    open ? 'top-1/2 -translate-y-1/2 -rotate-45' : 'bottom-0',
                                )}
                            />
                        </span>
                    </button>
                </div>
            </div>

            {/* Menu mobile : carte flottante sous la barre */}
            <AnimatePresence>
                {open && (
                    <motion.div
                        className="mx-auto mt-2 max-w-5xl overflow-hidden rounded-[1.75rem] bg-white p-3 shadow-[0_20px_50px_-20px_rgba(23,25,31,0.3)] ring-1 ring-black/[0.06] md:hidden"
                        initial={{ opacity: 0, y: -10, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.98 }}
                        transition={{ duration: 0.45, ease: easeOutExpo }}
                    >
                        <nav className="flex flex-col" aria-label="Navigation mobile">
                            {navigation.map((item, i) => (
                                <motion.div
                                    key={item.href}
                                    initial={{ opacity: 0, y: 8 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5, ease: easeOutExpo, delay: 0.04 * i }}
                                >
                                    <Link
                                        href={item.href}
                                        className={cn(
                                            'block rounded-2xl px-4 py-3.5 text-lg tracking-[-0.02em]',
                                            isActive(url, item.href) ? 'bg-linen text-ink' : 'text-ink-soft',
                                        )}
                                    >
                                        {item.label}
                                    </Link>
                                </motion.div>
                            ))}
                        </nav>
                        <div className="mt-3 grid grid-cols-2 gap-2">
                            <Link href="/contact" className="flex h-12 items-center justify-center rounded-full bg-ink text-sm font-medium text-white">
                                Rendez-vous
                            </Link>
                            <a
                                href={whatsappUrl(contact.whatsapp, contact.whatsapp_message)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex h-12 items-center justify-center rounded-full bg-mint text-sm font-medium text-ink"
                            >
                                WhatsApp
                            </a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.header>
    );
}
