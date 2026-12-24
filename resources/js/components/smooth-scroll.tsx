import { router } from '@inertiajs/react';
import Lenis from 'lenis';
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

const LenisContext = createContext<Lenis | null>(null);

export const useSmoothScroll = () => useContext(LenisContext);

/** Défilement fluide (désactivé si l'utilisateur préfère moins d'animations). */
export function SmoothScroll({ children }: { children: ReactNode }) {
    const [lenis, setLenis] = useState<Lenis | null>(null);

    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        const instance = new Lenis({ autoRaf: true, duration: 1.1, anchors: true });
        setLenis(instance);

        // Remonter en haut à chaque changement de page (pas lors d'un envoi de formulaire)
        let lastPath = window.location.pathname;
        const off = router.on('navigate', () => {
            if (window.location.pathname !== lastPath) {
                instance.scrollTo(0, { immediate: true, force: true });
                lastPath = window.location.pathname;
            }
        });

        return () => {
            off();
            instance.destroy();
            setLenis(null);
        };
    }, []);

    return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}
