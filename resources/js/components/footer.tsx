import { Link, usePage } from '@inertiajs/react';
import { ArrowUp, ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import { easeOutExpo } from '@/lib/motion';
import { whatsappUrl } from '@/lib/utils';
import { navigation } from './header';
import { Logo } from './logo';
import { useSmoothScroll } from './smooth-scroll';

const expertise = ['Visa Étudiant', 'Visa Travail', 'Regroupement Familial', 'Immigration Permanente'];

export function Footer() {
    const { site } = usePage().props;
    const { contact } = site;
    const lenis = useSmoothScroll();

    const toTop = () => (lenis ? lenis.scrollTo(0) : window.scrollTo({ top: 0, behavior: 'smooth' }));

    return (
        <footer className="relative overflow-hidden bg-ink text-white">
            <div aria-hidden className="pointer-events-none absolute -top-48 left-1/2 h-96 w-[60rem] -translate-x-1/2 rounded-full bg-sky/15 blur-[120px]" />

            <div className="container-site relative pt-20 pb-10">
                <div className="grid gap-14 lg:grid-cols-12">
                    <div className="lg:col-span-4">
                        <Logo tone="light" />
                        <p className="mt-6 max-w-xs leading-relaxed text-white/55">{site.tagline}. Du premier conseil jusqu'au départ.</p>
                        <a
                            href={whatsappUrl(contact.whatsapp, contact.whatsapp_message)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group mt-8 inline-flex items-center gap-3 rounded-full border border-white/15 py-2 pr-2 pl-5 text-sm font-medium transition-colors hover:border-white/40"
                        >
                            Une question ? Écrivez-nous
                            <span className="flex size-8 items-center justify-center rounded-full bg-[#25D366] text-ink transition-transform duration-500 ease-out-expo group-hover:rotate-45">
                                <ArrowUpRight className="size-4" />
                            </span>
                        </a>
                    </div>

                    <div className="grid gap-10 sm:grid-cols-3 lg:col-span-8">
                        <div>
                            <h3 className="eyebrow text-white/40">Navigation</h3>
                            <ul className="mt-5 space-y-3">
                                {navigation.map((item) => (
                                    <li key={item.href}>
                                        <Link href={item.href} prefetch className="text-white/75 transition-colors hover:text-sun">
                                            {item.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div>
                            <h3 className="eyebrow text-white/40">Expertises</h3>
                            <ul className="mt-5 space-y-3">
                                {expertise.map((label) => (
                                    <li key={label}>
                                        <Link href="/services" prefetch className="text-white/75 transition-colors hover:text-sun">
                                            {label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div>
                            <h3 className="eyebrow text-white/40">Contact</h3>
                            <ul className="mt-5 space-y-4 text-white/75">
                                <li>
                                    <a href={`mailto:${contact.email}`} className="flex items-start gap-3 break-all transition-colors hover:text-sun">
                                        <Mail className="mt-0.5 size-4 shrink-0 text-sky" /> {contact.email}
                                    </a>
                                </li>
                                <li>
                                    <a href={`tel:${contact.phone}`} className="flex items-start gap-3 transition-colors hover:text-sun">
                                        <Phone className="mt-0.5 size-4 shrink-0 text-sky" /> {contact.phone_display}
                                    </a>
                                </li>
                                <li>
                                    <a href={contact.map_link} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 transition-colors hover:text-sun">
                                        <MapPin className="mt-0.5 size-4 shrink-0 text-sky" />
                                        <span>
                                            {contact.address}
                                            <br />
                                            {contact.city}
                                        </span>
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

                <motion.div
                    aria-hidden
                    initial={{ opacity: 0, y: 60 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.4, ease: easeOutExpo }}
                    className="mt-20 font-display leading-[0.8] font-bold tracking-[-0.06em] text-white/[0.06] select-none"
                    style={{ fontSize: 'clamp(4rem, 16.5vw, 15.5rem)' }}
                >
                    FUTURELEARN
                </motion.div>

                <div className="mt-8 flex flex-col gap-4 border-t border-white/10 pt-8 text-sm text-white/40 sm:flex-row sm:items-center sm:justify-between">
                    <p>© {new Date().getFullYear()} {site.name}. Tous droits réservés.</p>
                    <div className="flex items-center gap-6">
                        <span>Yaoundé, Cameroun</span>
                        <button
                            type="button"
                            onClick={toTop}
                            className="flex size-10 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-sun hover:bg-sun hover:text-ink"
                            aria-label="Revenir en haut"
                        >
                            <ArrowUp className="size-4" />
                        </button>
                    </div>
                </div>
            </div>
        </footer>
    );
}
