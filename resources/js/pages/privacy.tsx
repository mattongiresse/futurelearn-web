import { Head, usePage } from '@inertiajs/react';
import type { ReactNode } from 'react';
import { PageHero } from '@/components/page-hero';
import { Reveal } from '@/components/reveal';
import { Container } from '@/components/ui';

export default function Privacy({ updatedAt }: { updatedAt: string }) {
    const { site } = usePage().props;
    const { contact } = site;

    const sections: { title: string; body: ReactNode }[] = [
        {
            title: 'Qui est responsable de vos données ?',
            body: (
                <p>
                    {site.name}, {contact.address}, {contact.city}. Pour toute question :{' '}
                    <a href={`mailto:${contact.email}`}>{contact.email}</a>.
                </p>
            ),
        },
        {
            title: 'Quelles informations collectons-nous ?',
            body: (
                <>
                    <p>Uniquement celles que vous nous transmettez via le formulaire de contact :</p>
                    <ul>
                        <li>votre nom, votre adresse email et votre numéro WhatsApp ;</li>
                        <li>le service qui vous intéresse et votre message ;</li>
                        <li>l'adresse IP de l'envoi, conservée pour protéger le formulaire contre les abus.</li>
                    </ul>
                </>
            ),
        },
        {
            title: 'À quoi servent-elles ?',
            body: (
                <p>
                    À répondre à votre demande, à préparer votre consultation et, si vous nous confiez votre dossier, à assurer son suivi. Elles ne
                    sont jamais vendues ni utilisées pour de la publicité.
                </p>
            ),
        },
        {
            title: 'Qui y a accès ?',
            body: (
                <p>
                    Seule l'équipe de l'agence. Les emails de confirmation sont envoyés par l'intermédiaire de notre prestataire d'envoi d'emails,
                    qui n'utilise vos données que pour cet envoi.
                </p>
            ),
        },
        {
            title: 'Combien de temps sont-elles conservées ?',
            body: <p>Le temps nécessaire au traitement de votre demande et au suivi de votre dossier, puis elles sont supprimées.</p>,
        },
        {
            title: 'Vos droits',
            body: (
                <p>
                    Vous pouvez à tout moment demander à consulter, corriger ou supprimer vos informations en écrivant à{' '}
                    <a href={`mailto:${contact.email}`}>{contact.email}</a>. Nous vous répondons dans les meilleurs délais.
                </p>
            ),
        },
        {
            title: 'Cookies et services tiers',
            body: (
                <>
                    <p>
                        Le site n'utilise aucun cookie publicitaire ni outil de mesure d'audience. Seuls des cookies techniques, indispensables au
                        fonctionnement du site et à la sécurité du formulaire, sont déposés.
                    </p>
                    <p>
                        La carte de la page Contact est fournie par Google Maps, et les liens WhatsApp ouvrent l'application WhatsApp : ces services
                        appliquent leurs propres règles de confidentialité.
                    </p>
                </>
            ),
        },
    ];

    return (
        <>
            <Head title="Confidentialité" />

            <PageHero title="Confidentialité" intro="Comment nous utilisons et protégeons les informations que vous nous confiez." crumb="Confidentialité" />

            <section className="py-20 sm:py-28">
                <Container>
                    <div className="grid gap-12 lg:grid-cols-12">
                        <Reveal className="lg:col-span-3">
                            <p className="text-sm text-muted lg:sticky lg:top-36">Dernière mise à jour : {updatedAt}</p>
                        </Reveal>
                        <div className="divide-y divide-line border-y border-line lg:col-span-8 lg:col-start-5">
                            {sections.map((section) => (
                                <Reveal key={section.title} className="py-8">
                                    <h2 className="text-xl font-medium tracking-[-0.02em]">{section.title}</h2>
                                    <div className="mt-3 space-y-3 leading-relaxed text-muted [&_a]:text-ink [&_a]:underline [&_a]:decoration-ink/20 [&_a]:underline-offset-4 hover:[&_a]:decoration-ink [&_li]:pl-1 [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5">
                                        {section.body}
                                    </div>
                                </Reveal>
                            ))}
                        </div>
                    </div>
                </Container>
            </section>
        </>
    );
}
