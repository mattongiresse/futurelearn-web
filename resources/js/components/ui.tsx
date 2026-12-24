import { Link } from '@inertiajs/react';
import { ArrowRight } from 'lucide-react';
import type { ComponentProps, ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { Reveal } from './reveal';

export function Container({ className, ...props }: ComponentProps<'div'>) {
    return <div className={cn('container-site', className)} {...props} />;
}

type SectionHeadingProps = {
    title: ReactNode;
    intro?: ReactNode;
    action?: ReactNode;
    align?: 'split' | 'center';
    className?: string;
};

/** En-tête de section : titre à gauche, intro et lien à droite (ou centrés). */
export function SectionHeading({ title, intro, action, align = 'split', className }: SectionHeadingProps) {
    if (align === 'center') {
        return (
            <Reveal className={cn('mx-auto max-w-2xl text-center', className)}>
                <h2 className="h-section">{title}</h2>
                {intro && <p className="lead mx-auto mt-5 max-w-xl">{intro}</p>}
                {action && <div className="mt-8 flex justify-center">{action}</div>}
            </Reveal>
        );
    }

    return (
        <div className={cn('grid gap-6 lg:grid-cols-12 lg:items-end', className)}>
            <Reveal className="lg:col-span-7">
                <h2 className="h-section">{title}</h2>
            </Reveal>
            {(intro || action) && (
                <Reveal delay={0.08} className="lg:col-span-4 lg:col-start-9">
                    {intro && <p className="lead">{intro}</p>}
                    {action && <div className="mt-5">{action}</div>}
                </Reveal>
            )}
        </div>
    );
}

type ButtonVariant = 'dark' | 'light' | 'ghost';

const variants: Record<ButtonVariant, string> = {
    dark: 'bg-ink text-white hover:bg-ink-soft',
    light: 'bg-white text-ink ring-1 ring-line hover:ring-ink/25',
    ghost: 'text-ink hover:bg-ink/[0.04]',
};

type ButtonProps = {
    href: string;
    children: ReactNode;
    variant?: ButtonVariant;
    icon?: ReactNode | false;
    external?: boolean;
    className?: string;
};

/** Bouton-lien en pastille, avec une flèche qui glisse au survol. */
export function Button({ href, children, variant = 'dark', icon, external, className }: ButtonProps) {
    const classes = cn(
        'group inline-flex h-12 items-center justify-center gap-2.5 rounded-full px-6 text-[0.95rem] font-medium transition-all duration-300',
        variants[variant],
        className,
    );

    const content = (
        <>
            {icon && icon}
            <span>{children}</span>
            {icon === undefined && (
                <ArrowRight className="size-4 transition-transform duration-500 ease-out-expo group-hover:translate-x-1" strokeWidth={1.8} />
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

/** Lien texte discret avec flèche. */
export function TextLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
    return (
        <Link href={href} prefetch className={cn('group inline-flex items-center gap-2 text-[0.95rem] font-medium text-ink', className)}>
            <span className="border-b border-ink/20 pb-0.5 transition-colors duration-300 group-hover:border-ink">{children}</span>
            <ArrowRight className="size-4 transition-transform duration-500 ease-out-expo group-hover:translate-x-1" strokeWidth={1.8} />
        </Link>
    );
}
