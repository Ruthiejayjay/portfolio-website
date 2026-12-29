export interface ExperienceItem {
    period: string;
    company: string;
    role: string;
    type: string;
    bullets: string[];
}

export interface ProjectItem {
    slug: string;
    title: string;
    category: string;
    description: string;
    highlights: string[];
    techStack: string[];
    githubUrl: string;
    liveUrl?: string;
}

export interface TechItem {
    line: number;
    name: string;
    color?: string;
}

export interface NavLink {
    label: string;
    href: string;
}
