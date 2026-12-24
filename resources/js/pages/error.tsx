import { Head } from '@inertiajs/react';
import { motion } from 'motion/react';
import { Button, Container } from '@/components/ui';
import { easeOutExpo } from '@/lib/motion';

const messages: Record<number, { title: string; text: string }> = {
    403: { title: 'Accès refusé', text: "Vous n'avez pas l'autorisation d'accéder à cette page." },
    404: { title: 'Page introuvable', text: "Cette page n'existe pas ou a changé d'adresse." },
    500: { title: 'Un incident technique est survenu', text: 'Réessayez dans un instant, ou contactez-nous sur WhatsApp.' },
    503: { title: 'Maintenance en cours', text: 'Le site est en cours de mise à jour. Merci de revenir dans quelques minutes.' },
};

export default function Error({ status }: { status: number }) {
    const { title, text } = messages[status] ?? messages[500];

    return (
        <>
            <Head title={title} />
            <section className="relative overflow-hidden pt-44 pb-32 sm:pt-56">
                <Container className="text-center">
                    <motion.p
                        className="text-sm text-muted tabular-nums"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8 }}
                    >
                        Erreur {status}
                    </motion.p>
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: easeOutExpo, delay: 0.1 }}>
                        <h1 className="h-display mx-auto mt-4 max-w-2xl">{title}</h1>
                        <p className="lead mx-auto mt-6 max-w-md">{text}</p>
                        <div className="mt-10 flex flex-wrap justify-center gap-3">
                            <Button href="/">Retour à l'accueil</Button>
                            <Button href="/contact" variant="light" icon={false}>
                                Nous contacter
                            </Button>
                        </div>
                    </motion.div>
                </Container>
            </section>
        </>
    );
}
