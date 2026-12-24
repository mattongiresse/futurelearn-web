import { Link } from '@inertiajs/react';
import { ArrowUpRight } from 'lucide-react';
import type { ComponentProps, ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { Reveal } from './reveal';

export function Container({ className, ...props }: ComponentProps<'div'>) {
    return <div className={cn('container-site', className)} {...props} />;
}

export function Eyebrow({ children, tone = 'dark', className }: { children: ReactNode; tone?: 'dark' | 'light'; className?: string }) {
    return (
        <span className={cn('eyebrow', tone === 'dark' ? 'text-ink/60' : 'text-white/60', className)}>
            <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-sun opacity-60 [animation-duration:2.4s]" />
                <span className="relative inline-flex size-2 rounded-full bg-sun ring-2 ring-sun/30" />
            </span>
            {children}
        </span>
    );
}

type SectionHeadingProps = {
    eyebrow: string;
    title: ReactNode;
    intro?: ReactNode;
    tone?: 'dark' | 'light';
    align?: 'split' | 'left' | 'center';
    action?: ReactNode;
    className?: string;
};

/** En-tête de section : sur-titre, grand titre, et texte d'intro à droite. */
export function SectionHeading({ eyebrow, title, intro, tone = 'dark', align = 'split', action, className }: SectionHeadingProps) {
    const light = tone === 'light';

    if (align === 'center') {
        return (
            <Reveal className={cn('mx-auto max-w-3xl text-center', className)}>
                <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
                <h2 className={cn('display-lg mt-5', light && 'text-white')}>{title}</h2>
                {intro && <p className={cn('mx-auto mt-6 max-w-xl text-lg leading-relaxed', light ? 'text-white/65' : 'text-muted')}>{intro}</p>}
                {action && <div className="mt-8">{action}</div>}
            </Reveal>
        );
    }

    return (
        <div className={cn('grid gap-8 lg:grid-cols-12 lg:items-end', className)}>
            <Reveal className={align === 'split' ? 'lg:col-span-7' : 'lg:col-span-9'}>
                <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
                <h2 className={cn('display-lg mt-5', light && 'text-white')}>{title}</h2>
            </Reveal>
            {(intro || action) && (
                <Reveal delay={0.1} className={cn(align === 'split' ? 'lg:col-span-4 lg:col-start-9' : 'lg:col-span-9')}>
                    {intro && <p className={cn('text-lg leading-relaxed', light ? 'text-white/65' : 'text-muted')}>{intro}</p>}
                    {action && <div className="mt-6">{action}</div>}
                </Reveal>
            )}
        </div>
    );
}

type ButtonVariant = 'dark' | 'sky' | 'sun' | 'light' | 'outline' | 'outline-light' | 'whatsapp';

const variants: Record<ButtonVariant, string> = {
    dark: 'bg-ink text-white hover:bg-ink-3',
    sky: 'bg-sky text-white hover:bg-sky-deep',
    sun: 'bg-sun text-ink hover:bg-sun-deep',
    light: 'bg-white text-ink hover:bg-mist',
    outline: 'border border-ink/15 text-ink hover:border-ink/40 hover:bg-ink/[0.03]',
    'outline-light': 'border border-white/20 text-white hover:border-white/50 hover:bg-white/5',
    whatsapp: 'bg-[#25D366] text-ink hover:bg-[#1fbe5a]',
};

const iconBg: Record<ButtonVariant, string> = {
    dark: 'bg-white/10',
    sky: 'bg-white/15',
    sun: 'bg-ink/10',
    light: 'bg-ink/5',
    outline: 'bg-ink/5',
    'outline-light': 'bg-white/10',
    whatsapp: 'bg-ink/10',
};

type ButtonProps = {
    href: string;
    children: ReactNode;
    variant?: ButtonVariant;
    icon?: ReactNode | false;
    external?: boolean;
    size?: 'md' | 'lg';
    className?: string;
};

/** Bouton-lien arrondi avec icône qui glisse au survol. */
export function Button({ href, children, variant = 'dark', icon, external, size = 'md', className }: ButtonProps) {
    const classes = cn(
        'group inline-flex items-center justify-center gap-3 rounded-full font-medium transition-colors duration-300',
        size === 'lg' ? 'py-2 pr-2 pl-7 text-base' : 'py-1.5 pr-1.5 pl-5 text-[0.94rem]',
        icon === false && (size === 'lg' ? 'px-7 py-4' : 'px-5 py-3'),
        variants[variant],
        className,
    );

    const content = (
        <>
            <span>{children}</span>
            {icon !== false && (
                <span
                    className={cn(
                        'relative flex items-center justify-center overflow-hidden rounded-full',
                        size === 'lg' ? 'size-11' : 'size-9',
                        iconBg[variant],
                    )}
                >
                    <span className="transition-transform duration-500 ease-out-expo group-hover:translate-x-[150%] group-hover:-translate-y-[150%]">
                        {icon ?? <ArrowUpRight className="size-[1.1rem]" strokeWidth={2} />}
                    </span>
                    <span className="absolute -translate-x-[150%] translate-y-[150%] transition-transform duration-500 ease-out-expo group-hover:translate-0">
                        {icon ?? <ArrowUpRight className="size-[1.1rem]" strokeWidth={2} />}
                    </span>
                </span>
            )}
        </>
    );

    if (external) {
        return (
            <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
                {content}
            </a>
        );
    }

    return (
        <Link href={href} prefetch className={classes}>
            {content}
        </Link>
    );
}

/** Lien texte souligné qui se dessine au survol. */
export function TextLink({ href, children, tone = 'dark', className }: { href: string; children: ReactNode; tone?: 'dark' | 'light'; className?: string }) {
    return (
        <Link
            href={href}
            prefetch
            className={cn('group inline-flex items-center gap-2 font-medium', tone === 'dark' ? 'text-ink' : 'text-white', className)}
        >
            <span className="relative">
                {children}
                <span className="absolute -bottom-0.5 left-0 h-px w-full origin-right scale-x-100 bg-current opacity-25" />
                <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-current transition-transform duration-500 ease-out-expo group-hover:scale-x-100" />
            </span>
            <ArrowUpRight className="size-4 transition-transform duration-500 ease-out-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
    );
}
