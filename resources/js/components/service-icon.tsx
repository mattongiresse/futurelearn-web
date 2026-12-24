import { Award, Briefcase, Compass, FileText, GraduationCap, PlaneTakeoff, Sparkles, Users, type LucideIcon } from 'lucide-react';

/** Icônes utilisables dans le champ "icon" des services (voir ServiceSeeder). */
const icons: Record<string, LucideIcon> = {
    'graduation-cap': GraduationCap,
    briefcase: Briefcase,
    users: Users,
    'plane-takeoff': PlaneTakeoff,
    'file-text': FileText,
    compass: Compass,
    award: Award,
};

export function ServiceIcon({ name, className }: { name: string; className?: string }) {
    const Icon = icons[name] ?? Sparkles;
    return <Icon className={className} strokeWidth={1.6} />;
}
