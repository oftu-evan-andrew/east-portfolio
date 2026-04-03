import type { Project, Skill, SocialLink } from '../types'

export const OWNER = {
    name: 'Evan Andrew S. Tilaon ',
    title: 'Full-Stack Engineer',
    location: 'Quezon City',
    email: 'evanandrewserrano.tilaon@gmail.com',
    avatar: 'AR',
}

export const ASCII_BANNER = `
███████╗   ██████╗   ███████╗   ████████╗
██╔════╝  ██╔═══██╗  ██╔════╝   ╚══██╔══╝
█████╗    ███████║   ╚█████╗       ██║   
██╔══╝    ██╔══██║    ╚═══██╗      ██║   
███████╗  ██║  ██║   ██████╔╝      ██║   
╚══════╝  ╚═╝  ╚═╝   ╚═════╝       ╚═╝  
`.trim()

export const PROJECTS: Project[] = [
    {
        name: 'SyncRoom',
        description: 'A full-stack productivity app built with React, Redux, and ASP.NET Core — featuring JWT auth, task categorization, and a user-scoped REST API.',
        stack: ['ASP.NET Core', 'React', 'React Router', 'Redux', 'Axios', 'TypeScript', 'Entity Framework Core', 'JWT Authentication', 'SQL Server'],
        repo: 'https://github.com/oftu-evan-andrew/meeting-room-booking-system',
        status: 'archived',
    },
    {
        name: 'AICS Grading System',
        description: 'A full-stack grading system built with React and Laravel that enables professors to manage student grades across multiple grading periods, with admin approval workflows and GPA calculations.',
        stack: ['Laravel', 'PHP', 'React', 'Auth Sanctum', 'Bootstrap', 'MySQL'],
        repo: 'https://github.com/oftu-evan-andrew/gradingsystem-api',
        status: 'archived',
    },
    {
        name: 'Productivity App',
        description: 'A RESTful API built with ASP.NET Core and Entity Framework Core for managing tasks and categories. Features JWT-based authentication, allowing users to register, login, and manage their personal todo list.',
        stack: ['ASP.NET Core, Entity Framework Core'],
        repo: 'https://github.com/oftu-evan-andrew/productivity-app',
        status: 'wip',
    },
    {
        name: 'Weather App',
        description: 'A sleek, real-time weather forecasting tool designed to provide accurate atmospheric data for any location worldwide. The application integrates with professional weather APIs to deliver up-to-date information in a clean, user-friendly interface.',
        stack: ['TypeScript', 'React', 'Supabase', 'React Router DOM'],
        repo: 'https://github.com/oftu-evan-andrew/weather-app',
        status: 'archived',
    },
]

export const SKILLS: Skill[] = [
    {
        category: 'Languages',
        items: ['TypeScript', 'PHP', 'SQL', 'JavaScript', 'C#'],
    },
    {
        category: 'Frontend',
        items: ['React', 'Next.js', 'Tailwind CSS', 'React Router DOM', 'Redux Toolkit'],
    },
    {
        category: 'Backend',
        items: ['ASP.NET Core', 'Laravel', 'REST APIs'],
    },
    {
        category: 'Databases',
        items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Supabase'],
    },
]

export const SOCIAL_LINKS: SocialLink[] = [
    { label: 'GitHub', url: 'https://github.com/oftu-evan-andrew', value: 'https://github.com/oftu-evan-andrew' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/evan-andrew-tilaon-697465384', value: 'https://www.linkedin.com/in/evan-andrew-tilaon-697465384' },
    { label: 'Facebook', url: 'https://www.facebook.com/andrewevan.tilaon.7', value: 'https://www.facebook.com/andrewevan.tilaon.7' },
    { label: 'Email', url: 'mailto:evanandrewserrano.tilaon@gmail.com', value: 'evanandrewserrano.tilaon@gmail.com' },
]
