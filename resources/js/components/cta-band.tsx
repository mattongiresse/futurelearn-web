import { usePage } from '@inertiajs/react';
import { Mail, MapPin, Phone } from 'lucide-react';
import { whatsappUrl } from '@/lib/utils';
import { FlightArc } from './flight-arc';
import { Reveal, RevealWords } from './reveal';
import { Button } from './ui';
import { WhatsAppIcon } from './whatsapp-fab';

type CtaBandProps = {
    title?: string;
    text?: string;
};

/** Panneau jaune beurre d'appel à l'action, en bas des pages : un avion traverse le panneau. */
export function CtaBand({
    title = 'Prêt à démarrer votre projet ?',
    text = 'Contactez-nous pour une première consultation : nous étudions votre profil et vous proposons le parcours le plus adapté.',
}: CtaBandProps) {
    const { contact } = usePage().props.site;

    const quickLinks = [
        { icon: Phone, label: contact.phone_display, href: `tel:${contact.phone}` },
        { icon: Mail, label: contact.email, href: `mailto:${contact.email}` },
        { icon: MapPin, label: 'Biyem-Assi, Yaoundé', href: contact.map_link, external: true },
    ];

    return (
        <section className="panel relative my-3 overflow-hidden bg-butter sm:my-5">

            {/* Trajectoire Yaoundé → destination, en fond */}
            <FlightArc
                d="M40 460 C 260 420, 380 120, 640 150 S 1000 300, 1160 60"
                viewBox="0 0 1200 500"
                preserveAspectRatio="xMidYMid slice"
                duration={9}
                planeSize={30}
                strokeWidth={1.5}
                dash="5 9"
                className="pointer-events-none absolute inset-0 size-full text-ink/15"
                planeClassName="text-ink/70"
            />

            <div className="container-site relative py-20 text-center sm:py-28">
                <RevealWords as="h2" inView words={title.split(' ')} className="h-section mx-auto max-w-2xl" />
                <Reveal delay={0.2}>
                    <p className="lead mx-auto mt-5 max-w-lg text-ink-soft">{text}</p>
                </Reveal>
                <Reveal delay={0.3} className="mt-9 flex flex-wrap justify-center gap-3">
                    <Button href="/contact">Prendre rendez-vous</Button>
                    <Button
                        href={whatsappUrl(contact.whatsapp, contact.whatsapp_message)}
                        external
                        variant="light"
                        icon={<WhatsAppIcon className="size-4 text-[#1fa855]" />}
                    >
                        WhatsApp
                    </Button>
                </Reveal>

                <Reveal delay={0.4} className="mx-auto mt-14 flex max-w-3xl flex-wrap justify-center gap-x-8 gap-y-3 border-t border-ink/10 pt-7 text-sm text-ink-soft">
                    {quickLinks.map(({ icon: Icon, label, href, external }) => (
                        <a
                            key={label}
                            href={href}
                            {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                            className="group inline-flex items-center gap-2 transition-colors hover:text-ink"
                        >
                            <Icon className="size-4 text-ink/50 transition-colors group-hover:text-ink" strokeWidth={1.7} />
                            {label}
                        </a>
                    ))}
                </Reveal>
            </div>
        </section>
    );
}
