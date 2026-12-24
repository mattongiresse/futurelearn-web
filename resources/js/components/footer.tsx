import { Link, usePage } from '@inertiajs/react';
import { ArrowUp } from 'lucide-react';
import type { ReactNode } from 'react';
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
        <footer className="panel mb-3 bg-white sm:mb-5">
            <div className="container-site pt-16 pb-8 sm:pt-20">
                <div className="grid gap-12 lg:grid-cols-12">
                    <div className="lg:col-span-4">
                        <Logo />
                        <p className="mt-5 max-w-xs leading-relaxed text-muted">{site.tagline}, du premier conseil jusqu'au départ.</p>
                    </div>

                    <div className="grid gap-10 sm:grid-cols-3 lg:col-span-8">
                        <FooterColumn title="Navigation">
                            {navigation.map((item) => (
                                <li key={item.href}>
                                    <Link href={item.href} prefetch className="text-ink-soft transition-colors hover:text-ink">
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </FooterColumn>
                        <FooterColumn title="Expertises">
                            {expertise.map((label) => (
                                <li key={label}>
                                    <Link href="/services" prefetch className="text-ink-soft transition-colors hover:text-ink">
                                        {label}
                                    </Link>
                                </li>
                            ))}
                        </FooterColumn>
                        <FooterColumn title="Contact">
                            <li>
                                <a href={`mailto:${contact.email}`} className="break-all text-ink-soft transition-colors hover:text-ink">
                                    {contact.email}
                                </a>
                            </li>
                            <li>
                                <a href={`tel:${contact.phone}`} className="text-ink-soft transition-colors hover:text-ink">
                                    {contact.phone_display}
                                </a>
                            </li>
                            <li>
                                <a
                                    href={whatsappUrl(contact.whatsapp, contact.whatsapp_message)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-ink-soft transition-colors hover:text-ink"
                                >
                                    WhatsApp
                                </a>
                            </li>
                            <li>
                                <a href={contact.map_link} target="_blank" rel="noopener noreferrer" className="text-ink-soft transition-colors hover:text-ink">
                                    {contact.address}
                                    <br />
                                    {contact.city}
                                </a>
                            </li>
                        </FooterColumn>
                    </div>
                </div>

                <div className="mt-16 flex flex-col gap-4 border-t border-line pt-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
                    <p className="flex flex-wrap items-center gap-x-5 gap-y-1">
                        <span>
                            © {new Date().getFullYear()} {site.name}
                        </span>
                        <Link href="/confidentialite" prefetch className="transition-colors hover:text-ink">
                            Confidentialité
                        </Link>
                    </p>
                    <button
                        type="button"
                        onClick={toTop}
                        className="inline-flex w-fit items-center gap-2 rounded-full px-3 py-1.5 transition-colors hover:bg-linen hover:text-ink"
                    >
                        Haut de page <ArrowUp className="size-3.5" />
                    </button>
                </div>
            </div>
        </footer>
    );
}

function FooterColumn({ title, children }: { title: string; children: ReactNode }) {
    return (
        <div>
            <h3 className="text-sm text-muted">{title}</h3>
            <ul className="mt-4 space-y-2.5 text-[0.95rem]">{children}</ul>
        </div>
    );
}
