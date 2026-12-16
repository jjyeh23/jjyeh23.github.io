import type { SocialLink } from "../types";

export const SOCIALS: SocialLink[] = [
    {
        name: "Github",
        href: "https://github.com/jjyeh23",
        linkTitle: `Follow Jin on Github`,
        isActive: true,
    },
    {
        name: "Mail",
        href: "jjyeh23 at gmail dot edu",
        linkTitle: `Send an email to Jin`,
        isActive: true,
    },
    {
        name: "Google Scholar",
        href: "https://scholar.google.com/citations?user=shannon",
        linkTitle: `Jin on Google Scholar`,
        isActive: false,
    },
    {
        name: "ORCID",
        href: "https://orcid.org/0009-0004-9808-8529",
        linkTitle: `Jin on ORCID`,
        isActive: true,
    },
    {
        name: "LinkedIn",
        href: "https://www.linkedin.com/in/jin-yeh/",
        linkTitle: `Jin on LinkedIn`,
        isActive: true, //
    },
];

export const SOCIAL_ICONS: Record<string, string> = {
    Github: "Github",
    Mail: "Mail",
    Linkedin: "LinkedIn",
    "Google Scholar": "GoogleScholar",
    ORCID: "ORCID",
    RSS: "RSS",
};
