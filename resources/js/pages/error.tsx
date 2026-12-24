import { Head } from '@inertiajs/react';
import { motion } from 'motion/react';
import { Button, Container } from '@/components/ui';
import { easeOutExpo } from '@/lib/motion';

const messages: Record<number, { title: string; text: string }> = {
    403: { title: 'Accès refusé', text: "Vous n'avez pas l'autorisation d'accéder à cette page." },
    404: { title: 'Page introuvable', text: "Cette page n'existe pas ou a changé d'adresse. Reprenons votre voyage depuis l'accueil." },
    500: { title: 'Petit incident technique', text: 'Une erreur est survenue de notre côté. Réessayez dans un instant ou contactez-nous sur WhatsApp.' },
    503: { title: 'Maintenance en cours', text: 'Le site est en cours de mise à jour. Merci de revenir dans quelques minutes.' },
};

export default function Error({ status }: { status: number }) {
    const { title, text } = messages[status] ?? messages[500];
    const digits = String(status).split('');

    return (
        <>
            <Head title={title} />
            <section className="relative overflow-hidden pt-40 pb-32 sm:pt-48">
                <Container className="relative text-center">
                    <div className="flex items-center justify-center font-display leading-none font-bold tracking-[-0.06em]" style={{ fontSize: 'clamp(7rem, 24vw, 18rem)' }}>
                        {digits.map((digit, i) => (
                            <motion.span
                                key={i}
                                className="relative inline-block"
                                initial={{ y: 80, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ duration: 1.1, ease: easeOutExpo, delay: i * 0.08 }}
                            >
                                {digit === '0' ? (
                                    <span className="relative inline-flex items-center justify-center">
                                        <span className="text-transparent">0</span>
                                        <motion.span
                                            className="absolute size-[0.72em] rounded-full bg-sun"
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                            transition={{ duration: 1.2, ease: easeOutExpo, delay: 0.4 }}
                                        />
                                    </span>
                                ) : (
                                    digit
                                )}
                            </motion.span>
                        ))}
                    </div>
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: easeOutExpo, delay: 0.4 }}>
                        <h1 className="display-md mt-6">{title}</h1>
                        <p className="mx-auto mt-5 max-w-md text-lg leading-relaxed text-muted">{text}</p>
                        <div className="mt-10 flex flex-wrap justify-center gap-3">
                            <Button href="/" size="lg">
                                Retour à l'accueil
                            </Button>
                            <Button href="/contact" variant="outline" size="lg" icon={false}>
                                Nous contacter
                            </Button>
                        </div>
                    </motion.div>
                </Container>
            </section>
        </>
    );
}
