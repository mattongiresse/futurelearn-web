import { Head, useForm, usePage } from '@inertiajs/react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Check, ChevronDown, Loader2, Mail, MapPin, Phone, type LucideIcon } from 'lucide-react';
import { useState, type FormEvent, type ReactNode } from 'react';
import { Reveal, RevealWords } from '@/components/reveal';
import { Container, Eyebrow } from '@/components/ui';
import { WhatsAppIcon } from '@/components/whatsapp-fab';
import { easeOutExpo } from '@/lib/motion';
import { cn, whatsappUrl } from '@/lib/utils';

export default function Contact({ services }: { services: string[] }) {
    const { site } = usePage().props;
    const { contact } = site;

    return (
        <>
            <Head title="Contact" />

            <section className="relative overflow-hidden pt-32 pb-24 sm:pt-40 sm:pb-32">
                <div aria-hidden className="pointer-events-none absolute -top-40 -right-40 size-[38rem] rounded-full bg-sun/20 blur-[120px]" />

                <Container className="relative">
                    <div className="max-w-4xl">
                        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: easeOutExpo }}>
                            <Eyebrow>Contact & consultation</Eyebrow>
                        </motion.div>
                        <RevealWords
                            className="display-xl mt-6"
                            delay={0.1}
                            words={['Parlons', 'de', 'votre', <span key="p" className="accent text-sky">projet.</span>]}
                        />
                        <motion.p
                            className="mt-8 max-w-xl text-lg leading-relaxed text-muted"
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1, ease: easeOutExpo, delay: 0.45 }}
                        >
                            Remplissez le formulaire ou échangez directement avec notre équipe sur WhatsApp. Nous revenons vers vous très rapidement.
                        </motion.p>
                    </div>

                    <div className="mt-16 grid gap-6 lg:mt-20 lg:grid-cols-12">
                        {/* Coordonnées */}
                        <motion.div
                            className="flex flex-col gap-4 lg:col-span-5"
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1, ease: easeOutExpo, delay: 0.55 }}
                        >
                            <a
                                href={whatsappUrl(contact.whatsapp, contact.whatsapp_message)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group relative overflow-hidden rounded-[1.75rem] bg-[#25D366] p-8 text-ink"
                            >
                                <div aria-hidden className="absolute -top-16 -right-16 size-48 rounded-full bg-white/20 transition-transform duration-700 ease-out-expo group-hover:scale-125" />
                                <div className="relative flex items-start justify-between">
                                    <WhatsAppIcon className="size-10" />
                                    <span className="flex size-11 items-center justify-center rounded-full bg-ink text-white transition-transform duration-500 ease-out-expo group-hover:rotate-45">
                                        <ArrowUpRight className="size-5" />
                                    </span>
                                </div>
                                <div className="relative mt-12">
                                    <div className="font-display text-3xl font-semibold tracking-[-0.035em]">Discuter sur WhatsApp</div>
                                    <div className="mt-2 text-ink/70">Le moyen le plus rapide de nous joindre · {contact.phone_display}</div>
                                </div>
                            </a>

                            <div className="divide-y divide-line rounded-[1.75rem] bg-mist px-7 py-2">
                                <ContactRow icon={Mail} label="Email" href={`mailto:${contact.email}`}>
                                    <span className="break-all">{contact.email}</span>
                                </ContactRow>
                                <ContactRow icon={Phone} label="Téléphone" href={`tel:${contact.phone}`}>
                                    {contact.phone_display}
                                </ContactRow>
                                <ContactRow icon={MapPin} label="Adresse" href={contact.map_link} external>
                                    {contact.address}, {contact.city}
                                </ContactRow>
                            </div>
                        </motion.div>

                        {/* Formulaire */}
                        <motion.div
                            className="lg:col-span-7"
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1, ease: easeOutExpo, delay: 0.65 }}
                        >
                            <ContactForm services={services} />
                        </motion.div>
                    </div>
                </Container>
            </section>

            {/* Carte */}
            <section className="pb-24 sm:pb-32">
                <Container>
                    <Reveal className="relative overflow-hidden rounded-[2rem] bg-mist ring-1 ring-line">
                        <iframe
                            src={contact.map_embed}
                            title="Localisation de l'agence FUTURELEARN à Yaoundé"
                            className="h-[26rem] w-full grayscale-[35%] sm:h-[32rem]"
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            allowFullScreen
                        />
                        <div className="absolute bottom-4 left-4 max-w-xs rounded-2xl bg-white p-5 shadow-xl sm:bottom-6 sm:left-6">
                            <div className="eyebrow text-ink/50">Nous retrouver</div>
                            <div className="mt-2 font-display text-xl font-semibold tracking-[-0.03em]">{contact.city}</div>
                            <div className="mt-1 text-sm text-muted">{contact.address}</div>
                            <a
                                href={contact.map_link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-sky-deep hover:text-ink"
                            >
                                Itinéraire <ArrowUpRight className="size-4" />
                            </a>
                        </div>
                    </Reveal>
                </Container>
            </section>
        </>
    );
}

function ContactRow({ icon: Icon, label, href, external, children }: { icon: LucideIcon; label: string; href: string; external?: boolean; children: ReactNode }) {
    return (
        <a
            href={href}
            {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className="group flex items-center gap-4 py-5"
        >
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white text-sky-deep transition-colors duration-300 group-hover:bg-sun group-hover:text-ink">
                <Icon className="size-5" strokeWidth={1.7} />
            </span>
            <span className="min-w-0 flex-1">
                <span className="block text-xs text-muted">{label}</span>
                <span className="mt-0.5 block font-medium">{children}</span>
            </span>
            <ArrowUpRight className="size-4 text-ink/30 transition-all duration-500 ease-out-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink" />
        </a>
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
    const { data, setData, errors, processing } = form;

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
        <div className="relative h-full overflow-hidden rounded-[1.75rem] bg-white p-7 ring-1 ring-line sm:p-10">
            <AnimatePresence mode="wait" initial={false}>
                {sentMessage ? (
                    <motion.div
                        key="sent"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.6, ease: easeOutExpo }}
                        className="flex h-full min-h-[30rem] flex-col items-center justify-center text-center"
                    >
                        <motion.span
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.15 }}
                            className="flex size-20 items-center justify-center rounded-full bg-sun"
                        >
                            <Check className="size-9 text-ink" strokeWidth={2.4} />
                        </motion.span>
                        <h2 className="mt-8 font-display text-3xl font-semibold tracking-[-0.035em]">Message envoyé</h2>
                        <p className="mt-4 max-w-sm leading-relaxed text-muted">{sentMessage}</p>
                        <button
                            type="button"
                            onClick={() => setSentMessage(null)}
                            className="mt-8 rounded-full border border-line px-5 py-2.5 text-sm font-medium transition-colors hover:border-ink"
                        >
                            Envoyer un autre message
                        </button>
                    </motion.div>
                ) : (
                    <motion.form
                        key="form"
                        onSubmit={submit}
                        noValidate
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.4 }}
                    >
                        <h2 className="font-display text-2xl font-semibold tracking-[-0.03em]">Envoyez-nous un message</h2>
                        <p className="mt-2 text-sm text-muted">Les champs marqués d'un * sont obligatoires.</p>

                        <div className="mt-8 grid gap-5 sm:grid-cols-2">
                            <Field label="Nom complet *" error={errors.name} className="sm:col-span-2">
                                <input
                                    className="field"
                                    value={data.name}
                                    onChange={(e) => setData('name', e.target.value)}
                                    autoComplete="name"
                                    placeholder="Votre nom et prénom"
                                />
                            </Field>
                            <Field label="Adresse email *" error={errors.email}>
                                <input
                                    type="email"
                                    className="field"
                                    value={data.email}
                                    onChange={(e) => setData('email', e.target.value)}
                                    autoComplete="email"
                                    placeholder="vous@exemple.com"
                                />
                            </Field>
                            <Field label="Numéro WhatsApp *" error={errors.phone}>
                                <input
                                    type="tel"
                                    className="field"
                                    value={data.phone}
                                    onChange={(e) => setData('phone', e.target.value)}
                                    autoComplete="tel"
                                    placeholder="+237 6XX XX XX XX"
                                />
                            </Field>
                            <Field label="Service souhaité *" error={errors.service} className="sm:col-span-2">
                                <div className="relative">
                                    <select
                                        className={cn('field cursor-pointer appearance-none pr-12', !data.service && 'text-muted/70')}
                                        value={data.service}
                                        onChange={(e) => setData('service', e.target.value)}
                                    >
                                        <option value="" disabled>
                                            Choisissez un service
                                        </option>
                                        {services.map((s) => (
                                            <option key={s} value={s} className="text-ink">
                                                {s}
                                            </option>
                                        ))}
                                    </select>
                                    <ChevronDown className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-muted" />
                                </div>
                            </Field>

                            <AnimatePresence initial={false}>
                                {data.service === 'Autre' && (
                                    <motion.div
                                        className="sm:col-span-2"
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: 'auto' }}
                                        exit={{ opacity: 0, height: 0 }}
                                        transition={{ duration: 0.4, ease: easeOutExpo }}
                                    >
                                        <Field label="Précisez votre besoin *" error={errors.other_service}>
                                            <input
                                                className="field"
                                                value={data.other_service}
                                                onChange={(e) => setData('other_service', e.target.value)}
                                                placeholder="Ex. : visa touristique, légalisation de diplômes…"
                                            />
                                        </Field>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            <Field label="Votre message *" error={errors.message} className="sm:col-span-2">
                                <textarea
                                    className="field min-h-36 resize-y"
                                    value={data.message}
                                    onChange={(e) => setData('message', e.target.value)}
                                    placeholder="Parlez-nous de votre projet : destination, calendrier, situation…"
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

                        <AnimatePresence>
                            {(errors as Record<string, string>).form && (
                                <motion.p
                                    initial={{ opacity: 0, y: -6 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0 }}
                                    className="mt-6 rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-700"
                                    role="alert"
                                >
                                    {(errors as Record<string, string>).form}
                                </motion.p>
                            )}
                        </AnimatePresence>

                        <div className="mt-8 flex flex-col-reverse gap-5 sm:flex-row sm:items-center sm:justify-between">
                            <p className="text-xs leading-relaxed text-muted sm:max-w-[16rem]">
                                Vos informations servent uniquement à vous répondre. Un accusé de réception vous est envoyé par email.
                            </p>
                            <button
                                type="submit"
                                disabled={processing}
                                className="group inline-flex items-center justify-center gap-3 rounded-full bg-ink py-2 pr-2 pl-7 font-medium text-white transition-colors duration-300 hover:bg-sky disabled:cursor-wait disabled:opacity-70"
                            >
                                {processing ? 'Envoi en cours…' : 'Envoyer le message'}
                                <span className="flex size-11 items-center justify-center rounded-full bg-white/10">
                                    {processing ? (
                                        <Loader2 className="size-5 animate-spin" />
                                    ) : (
                                        <ArrowUpRight className="size-5 transition-transform duration-500 ease-out-expo group-hover:rotate-45" />
                                    )}
                                </span>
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
            <span className="mb-2 block text-sm font-medium text-ink/80">{label}</span>
            <span className={cn('block', error && '[&_.field]:border-red-400 [&_.field]:bg-red-50/40')}>{children}</span>
            <AnimatePresence>
                {error && (
                    <motion.span
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="block overflow-hidden text-sm text-red-600"
                    >
                        <span className="block pt-2">{error}</span>
                    </motion.span>
                )}
            </AnimatePresence>
        </label>
    );
}
