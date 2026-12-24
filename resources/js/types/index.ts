export type SiteContact = {
    email: string;
    phone: string;
    phone_display: string;
    whatsapp: string;
    whatsapp_message: string;
    address: string;
    city: string;
    map_embed: string;
    map_link: string;
};

export type Site = {
    name: string;
    shortName: string;
    tagline: string;
    contact: SiteContact;
    socials: Partial<Record<'facebook' | 'instagram' | 'linkedin', string>>;
};

export type Destination = {
    id: number;
    name: string;
    slug: string;
    country_code: string;
    city: string;
    tagline: string;
    image: string;
};

export type Service = {
    id: number;
    title: string;
    slug: string;
    icon: string;
    description: string;
    highlights: string[] | null;
    image: string;
    is_featured: boolean;
};

export type Testimonial = {
    id: number;
    name: string;
    project: string;
    destination: string;
    country_code: string;
    quote: string;
    avatar: string;
    rating: number;
};

export type TextItem = {
    title: string;
    description: string;
};

declare module '@inertiajs/core' {
    export interface InertiaConfig {
        sharedPageProps: {
            site: Site;
        };
        flashDataType: {
            success?: string;
        };
    }
}
