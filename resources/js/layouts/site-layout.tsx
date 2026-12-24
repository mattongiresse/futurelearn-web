import { usePage } from '@inertiajs/react';
import { motion } from 'motion/react';
import type { ReactNode } from 'react';
import { Footer } from '@/components/footer';
import { Header } from '@/components/header';
import { SmoothScroll } from '@/components/smooth-scroll';
import { WhatsAppFab } from '@/components/whatsapp-fab';

export default function SiteLayout({ children }: { children: ReactNode }) {
    const { url } = usePage();
    const path = url.split('?')[0];

    return (
        <SmoothScroll>
            <a href="#contenu" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white">
                Aller au contenu
            </a>
            <Header />
            <motion.main
                id="contenu"
                key={path}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
            >
                {children}
            </motion.main>
            <Footer />
            <WhatsAppFab />
        </SmoothScroll>
    );
}
