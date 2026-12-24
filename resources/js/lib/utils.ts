import { clsx, type ClassValue } from 'clsx';

export function cn(...inputs: ClassValue[]) {
    return clsx(inputs);
}

export function flagUrl(code: string, width: 40 | 80 | 160 = 80) {
    return `https://flagcdn.com/w${width}/${code.toLowerCase()}.png`;
}

export function whatsappUrl(number: string, message?: string) {
    const query = message ? `?text=${encodeURIComponent(message)}` : '';
    return `https://wa.me/${number.replace(/\D/g, '')}${query}`;
}

export const pad = (n: number) => String(n).padStart(2, '0');

/** Pays précédés de « au » (masculins) ; les autres prennent « en ». */
const masculine = new Set(['ca', 'gb', 'lu', 'jp', 'ma', 'sn', 'br', 'pt', 'mx']);

/** « au Canada », « en France »... */
export function inCountry(name: string, code: string) {
    return `${masculine.has(code.toLowerCase()) ? 'au' : 'en'} ${name}`;
}
