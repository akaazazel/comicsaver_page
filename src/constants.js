import githubIcon from "./assets/icons/github.svg";
import linkedinIcon from "./assets/icons/linkedin.svg";
import instagramIcon from "./assets/icons/instagram.svg";
import logoIcon from "./assets/icons/logo.webp";

export const PROJECT_DETAILS = {
    name: "ComicSaver",
    version: "v0.1.1",
    tagline: "Download Comics with Ease.",
    description:
        "A robust, Selenium-based CLI tool to scrape and download high-quality comics from ReadComicOnline.li. Handles Cloudflare, lazy-loading, and PDF generation automatically.",
    githubUrl: "https://github.com/akaazazel/comicsaver",
    pypiUrl: "https://pypi.org/project/comicsaver/",
    logo: logoIcon,
};

export const AUTHOR_DETAILS = {
    name: "Akshay C V",
    bio: "Hi! I'm Akshay, a student and developer skilled in Python, FastAPI, React, and JS. I build tools to automate and simplify digital workflows.",
    skills: ["Python", "FastAPI", "React", "JavaScript", "Selenium"],
    socials: [
        {
            name: "GitHub",
            url: "https://github.com/akaazazel",
            icon: githubIcon,
        },
        {
            name: "LinkedIn",
            url: "https://www.linkedin.com/in/cvakshay/",
            icon: linkedinIcon,
        },
        {
            name: "Instagram",
            url: "https://www.instagram.com/akaazazel/",
            icon: instagramIcon,
        },
    ],
    email: "cvakshay764@gmail.com",
};

export const COMMANDS = {
    install: "pip install comicsaver",
    usageExample:
        'comicsaver "https://readcomiconline.li/Comic/JLA-Avengers/Issue-1" --pdf --headless',
};
