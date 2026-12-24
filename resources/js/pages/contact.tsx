import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Check, Loader2 } from 'lucide-react';
import { useState, type FormEvent, type ReactNode } from 'react';
import { Reveal, RevealWords } from '@/components/reveal';
import { Container } from '@/components/ui';
import { WhatsAppIcon } from '@/components/whatsapp-fab';
import { easeOutExpo } from '@/lib/motion';
import { cn, whatsappUrl } from '@/lib/utils';

export default function Contact({ services }: { services: string[] }) {
    const { contact } = usePage().props.site;
    const whatsapp = whatsappUrl(contact.whatsapp, contact.whatsapp_message);

    const channels = [
        { label: 'WhatsApp', value: contact.phone_display, href: whatsapp, external: true },
        { label: 'Email', value: contact.email, href: `mailto:${contact.email}` },
        { label: 'Téléphone', value: contact.phone_display, href: `tel:${contact.phone}` },
        { label: 'Adresse', value: `${contact.address}, ${contact.city}`, href: contact.map_link, external: true },
    ];

    return (
        <>
            <Head title="Contact" />

            <section className="relative pt-36 pb-20 sm:pt-44 sm:pb-28">

                <Container>
                    <div className="grid gap-16 lg:grid-cols-12 lg:gap-12">
                        {/* Colonne gauche : titre et coordonnées */}
                        <div className="lg:col-span-5">
                            <div className="lg:sticky lg:top-36">
                                <RevealWords words={'Parlons de votre projet'.split(' ')} className="h-display" delay={0.1} />
                                <motion.p
                                    className="lead mt-7 max-w-md"
                                    initial={{ opacity: 0, y: 16 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 1, ease: easeOutExpo, delay: 0.4 }}
                                >
                                    Décrivez votre situation en quelques lignes. Un conseiller vous répond par email ou sur WhatsApp.
                                </motion.p>

                                <motion.ul
                                    className="mt-12 border-t border-line"
                                    initial={{ opacity: 0, y: 16 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 1, ease: easeOutExpo, delay: 0.55 }}
                                >
                                    {channels.map((c) => (
                                        <li key={c.label} className="border-b border-line">
                                            <a
                                                href={c.href}
                                                {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                                                className="group grid grid-cols-[6.5rem_1fr_auto] items-baseline gap-4 py-5"
                                            >
                                                <span className="text-sm text-muted">{c.label}</span>
                                                <span className="min-w-0 break-words text-ink">{c.value}</span>
                                                <ArrowUpRight className="size-4 self-center text-ink/25 transition-all duration-500 ease-out-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink" />
                                            </a>
                                        </li>
                                    ))}
                                </motion.ul>

                                <motion.a
                                    href={whatsapp}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group mt-8 inline-flex h-12 items-center gap-2.5 rounded-full bg-white px-6 text-[0.95rem] font-medium ring-1 ring-line transition hover:ring-ink/25"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ duration: 1, delay: 0.7 }}
                                >
                                    <WhatsAppIcon className="size-4 text-[#1fa855]" />
                                    Écrire sur WhatsApp
                                </motion.a>
                            </div>
                        </div>

                        {/* Colonne droite : formulaire */}
                        <motion.div
                            className="lg:col-span-7"
                            initial={{ opacity: 0, y: 24 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1.1, ease: easeOutExpo, delay: 0.35 }}
                        >
                            <ContactForm services={services} />
                        </motion.div>
                    </div>
                </Container>
            </section>

            {/* Carte */}
            <section className="pb-20 sm:pb-28">
                <Container>
                    <Reveal className="overflow-hidden rounded-[2rem] bg-white p-2">
                        <iframe
                            src={contact.map_embed}
                            title="Localisation de l'agence FUTURELEARN à Yaoundé"
                            className="h-[22rem] w-full rounded-[1.6rem] grayscale-[60%] transition-[filter] duration-700 hover:grayscale-0 sm:h-[28rem]"
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            allowFullScreen
                        />
                        <div className="flex flex-col gap-2 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                            <p className="text-ink">
                                {contact.address}, {contact.city}
                            </p>
                            <a
                                href={contact.map_link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 text-[0.95rem] text-muted transition-colors hover:text-ink"
                            >
                                Ouvrir l'itinéraire <ArrowUpRight className="size-4" />
                            </a>
                        </div>
                    </Reveal>
                </Container>
            </section>
        </>
    );
}

/* ------------------------------------------------------------------ */

function ContactForm({ services }: { services: string[] }) {
    const { url } = usePage();
    const requested = new URLSearchParams(url.split('?')[1] ?? '').get('service') ?? '';
    const [sentMessage, setSentMessage] = useState<string | null>(null);

    const form = useForm({
        name: '',
        email: '',
        phone: '',
        service: services.includes(requested) ? requested : '',
        other_service: '',
        message: '',
        website: '', // piège à robots, invisible
    });
    const { data, setData, processing } = form;
    const errors = form.errors as Record<string, string | undefined>;

    const submit = (e: FormEvent) => {
        e.preventDefault();
        form.post('/contact', {
            preserveScroll: true,
            onSuccess: (page) => {
                form.reset();
                setSentMessage((page.flash?.success as string | undefined) ?? 'Votre message a bien été envoyé.');
            },
        });
    };

    return (
        <div className="rounded-[2rem] bg-white p-7 sm:p-12">
            <AnimatePresence mode="wait" initial={false}>
                {sentMessage ? (
                    <motion.div
                        key="sent"
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -16 }}
                        transition={{ duration: 0.6, ease: easeOutExpo }}
                        className="flex min-h-[34rem] flex-col items-start justify-center"
                    >
                        <motion.span
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.1 }}
                            className="flex size-14 items-center justify-center rounded-full bg-mint"
                        >
                            <Check className="size-6" strokeWidth={2} />
                        </motion.span>
                        <h2 className="mt-8 text-3xl font-medium tracking-[-0.035em]">Merci, c'est envoyé.</h2>
                        <p className="lead mt-3 max-w-md">{sentMessage}</p>
                        <button
                            type="button"
                            onClick={() => setSentMessage(null)}
                            className="mt-10 border-b border-ink/20 pb-0.5 text-[0.95rem] font-medium transition-colors hover:border-ink"
                        >
                            Envoyer un autre message
                        </button>
                    </motion.div>
                ) : (
                    <motion.form key="form" onSubmit={submit} noValidate initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                        {/* Choix du service en pastilles */}
                        <fieldset>
                            <legend className="text-sm text-muted">Votre projet</legend>
                            <div className="mt-4 flex flex-wrap gap-2">
                                {services.map((s) => (
                                    <label key={s} className="cursor-pointer">
                                        <input
                                            type="radio"
                                            name="service"
                                            value={s}
                                            checked={data.service === s}
                                            onChange={() => setData('service', s)}
                                            className="peer sr-only"
                                        />
                                        <span className="inline-flex h-10 items-center rounded-full px-4 text-[0.92rem] text-ink-soft ring-1 ring-line transition-all duration-300 peer-checked:bg-ink peer-checked:text-white peer-checked:ring-ink peer-focus-visible:ring-2 peer-focus-visible:ring-accent hover:ring-ink/30">
                                            {s}
                                        </span>
                                    </label>
                                ))}
                            </div>
                            {errors.service && <p className="mt-3 text-sm text-red-600">{errors.service}</p>}
                        </fieldset>

                        <AnimatePresence initial={false}>
                            {data.service === 'Autre' && (
                                <motion.div
                                    className="overflow-hidden"
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    exit={{ opacity: 0, height: 0 }}
                                    transition={{ duration: 0.45, ease: easeOutExpo }}
                                >
                                    <Field label="Précisez votre besoin" error={errors.other_service} className="pt-8">
                                        <input
                                            className="field"
                                            value={data.other_service}
                                            onChange={(e) => setData('other_service', e.target.value)}
                                            placeholder="Visa touristique, légalisation de diplômes…"
                                        />
                                    </Field>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <div className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2">
                            <Field label="Nom complet" error={errors.name} className="sm:col-span-2">
                                <input className="field" value={data.name} onChange={(e) => setData('name', e.target.value)} autoComplete="name" placeholder="Jean Dupont" />
                            </Field>
                            <Field label="Email" error={errors.email}>
                                <input
                                    type="email"
                                    className="field"
                                    value={data.email}
                                    onChange={(e) => setData('email', e.target.value)}
                                    autoComplete="email"
                                    placeholder="vous@exemple.com"
                                />
                            </Field>
                            <Field label="WhatsApp" error={errors.phone}>
                                <input
                                    type="tel"
                                    className="field"
                                    value={data.phone}
                                    onChange={(e) => setData('phone', e.target.value)}
                                    autoComplete="tel"
                                    placeholder="+237 6XX XX XX XX"
                                />
                            </Field>
                            <Field label="Message" error={errors.message} className="sm:col-span-2">
                                <textarea
                                    rows={4}
                                    className="field resize-none"
                                    value={data.message}
                                    onChange={(e) => setData('message', e.target.value)}
                                    placeholder="Destination, calendrier, situation actuelle…"
                                />
                            </Field>

                            {/* Piège à robots : invisible pour les humains */}
                            <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                                <label>
                                    Site web
                                    <input tabIndex={-1} autoComplete="off" value={data.website} onChange={(e) => setData('website', e.target.value)} />
                                </label>
                            </div>
                        </div>

                        {errors.form && (
                            <p className="mt-8 rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">
                                {errors.form}
                            </p>
                        )}

                        <div className="mt-12 flex flex-col-reverse gap-5 sm:flex-row sm:items-center sm:justify-between">
                            <p className="max-w-xs text-sm leading-relaxed text-muted">
                                Vos informations servent uniquement à vous répondre.{' '}
                                <Link href="/confidentialite" className="underline decoration-ink/20 underline-offset-4 transition-colors hover:text-ink hover:decoration-ink">
                                    Confidentialité
                                </Link>
                            </p>
                            <button
                                type="submit"
                                disabled={processing}
                                className="group inline-flex h-13 items-center justify-center gap-2.5 rounded-full bg-ink px-8 font-medium text-white transition-colors hover:bg-ink-soft disabled:cursor-wait disabled:opacity-70"
                            >
                                {processing ? (
                                    <>
                                        <Loader2 className="size-4 animate-spin" /> Envoi en cours…
                                    </>
                                ) : (
                                    <>
                                        Envoyer
                                        <ArrowRight className="size-4 transition-transform duration-500 ease-out-expo group-hover:translate-x-1" strokeWidth={1.8} />
                                    </>
                                )}
                            </button>
                        </div>
                    </motion.form>
                )}
            </AnimatePresence>
        </div>
    );
}

function Field({ label, error, className, children }: { label: string; error?: string; className?: string; children: ReactNode }) {
    return (
        <label className={cn('block', className)}>
            <span className="block text-sm text-muted">{label}</span>
            <span className={cn('block', error && '[&_.field]:border-red-400')}>{children}</span>
            {error && <span className="block pt-2 text-sm text-red-600">{error}</span>}
        </label>
    );
}
