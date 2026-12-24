import { zucchetti, kruk, otto } from "../assets/images";

import {
    contact,
    css,
    express,
    git,
    github,
    html,
    javascript,
    linkedin,
    java,
    motion,
    mui,
    nextjs,
    nodejs,
    react,
    redux,
    sass,
    tailwindcss,
    typescript
} from "../assets/icons";

export const skills = [
    {
        imageUrl: css,
        name: "CSS",
        type: "Frontend",
    },
    {
        imageUrl: express,
        name: "Express",
        type: "Backend",
    },
    {
        imageUrl: git,
        name: "Git",
        type: "Version Control",
    },
    {
        imageUrl: github,
        name: "GitHub",
        type: "Version Control",
    },
    {
        imageUrl: html,
        name: "HTML",
        type: "Frontend",
    },
    {
        imageUrl: javascript,
        name: "JavaScript",
        type: "Frontend",
    },
    {
        imageUrl: java,
        name: "Java",
        type: "Backend",
    },
    {
        imageUrl: motion,
        name: "Motion",
        type: "Animation",
    },
    {
        imageUrl: mui,
        name: "Material-UI",
        type: "Frontend",
    },
    {
        imageUrl: nextjs,
        name: "Next.js",
        type: "Frontend",
    },
    {
        imageUrl: nodejs,
        name: "Node.js",
        type: "Backend",
    },
    {
        imageUrl: react,
        name: "React",
        type: "Frontend",
    },
    {
        imageUrl: redux,
        name: "Redux",
        type: "State Management",
    },
    {
        imageUrl: sass,
        name: "Sass",
        type: "Frontend",
    },
    {
        imageUrl: tailwindcss,
        name: "Tailwind CSS",
        type: "Frontend",
    },
    {
        imageUrl: typescript,
        name: "TypeScript",
        type: "Frontend",
    }
];

export const experiences = [
    {
        title: "Senior Software Developer",
        company_name: "KRUK Italia",
        icon: kruk,
        iconBg: "#FFFFFF",
        date: "November 2025 - Present",
        points: [
            "Contributing to the architecture and modernization of enterprise legal process management platforms using modern .NET technologies.",
            "Designing domain models and business capabilities using Domain-Driven Design (DDD), Event Storming, and modular monolith architecture.",
            "Implementing asynchronous messaging and event-driven integrations using Wolverine, RabbitMQ, and Marten.",
            "Designing REST APIs, persistence strategies, and integration boundaries using ASP.NET Core, EF Core, and PostgreSQL.",
            "Participating in architectural decisions, technical design, security, and deployment practices across enterprise environments."
        ],
    },
    {
        title: "Senior Software Developer",
        company_name: "Zucchetti S.p.A. - Infinity Platform",
        icon: zucchetti,
        iconBg: "#FFFFFF",
        date: "2012 - November 2025",
        points: [
            "Developed and evolved enterprise software supporting complex logistics and manufacturing business processes.",
            "Contributed to software modernization and business process redesign, improving maintainability and operational efficiency.",
            "Designed and implemented frontend, backend, and enterprise integration solutions.",
            "Implemented SOAP services, email workflows, and search and indexing solutions using Apache Solr.",
            "Supported business-critical production systems and collaborated with analysts and stakeholders."
        ],
    },
    {
        title: "Inventory Management & Documentation",
        company_name: "OTO MELARA",
        icon: otto,
        iconBg: "#FFFFFF",
        date: "2008 - 2012",
        points: [
            "Managed inventory documentation, logistics records, and structured business workflows within an industrial environment."
        ],
    },
];

export const socialLinks = [
    {
        name: "Contact",
        iconUrl: contact,
        link: "/contact",
    },
    {
        name: "GitHub",
        iconUrl: github,
        link: "https://github.com/Zahedu",
    },
    {
        name: "LinkedIn",
        iconUrl: linkedin,
        link: "https://www.linkedin.com/in/eduard-emanuel-zaharia-411070334/",
    }
];

export const projects = [];