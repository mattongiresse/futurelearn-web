import '../css/app.css';

import { createInertiaApp } from '@inertiajs/react';
import { createRoot } from 'react-dom/client';
import SiteLayout from '@/layouts/site-layout';

const siteName = 'FUTURELEARN AND SERVICES';

createInertiaApp({
    title: (title) => (title ? `${title} · ${siteName}` : siteName),
    // Chaque page est chargée à la demande (fichiers JS plus légers)
    resolve: (name) => {
        const pages = import.meta.glob<{ default: never }>('./pages/**/*.tsx');
        return pages[`./pages/${name}.tsx`]().then((module) => module.default);
    },
    layout: () => SiteLayout,
    setup({ el, App, props }) {
        createRoot(el).render(<App {...props} />);
    },
    progress: {
        color: '#0A9BE0',
        showSpinner: false,
    },
});
