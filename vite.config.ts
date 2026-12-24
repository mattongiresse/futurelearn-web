import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import { bunny } from 'laravel-vite-plugin/fonts';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath, URL } from 'node:url';

export default defineConfig({
    plugins: [
        laravel({
            input: ['resources/css/app.css', 'resources/js/app.tsx'],
            refresh: true,
            fonts: [
                bunny('Inter Tight', { weights: [400, 500, 600, 700], fallbacks: ['ui-sans-serif', 'system-ui', 'sans-serif'] }),
                bunny('Inter', { weights: [400, 500, 600], fallbacks: ['ui-sans-serif', 'system-ui', 'sans-serif'] }),
                bunny('Instrument Serif', { weights: [400], styles: ['normal', 'italic'], fallbacks: ['ui-serif', 'Georgia', 'serif'] }),
            ],
        }),
        react(),
        tailwindcss(),
    ],
    resolve: {
        alias: {
            '@': fileURLToPath(new URL('./resources/js', import.meta.url)),
        },
    },
    server: {
        watch: {
            ignored: ['**/storage/framework/views/**'],
        },
    },
});
