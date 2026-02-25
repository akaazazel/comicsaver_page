import React from "react";
import ThemeToggle from "./components/ThemeToggle";
import CopyButton from "./components/CopyButton";
import { PROJECT_DETAILS, AUTHOR_DETAILS, COMMANDS } from "./constants";
import "./App.css";

function App() {
    return (
        <div className="app">
            <nav className="navbar">
                <div className="container nav-content">
                    <div className="logo">
                        <img
                            src={PROJECT_DETAILS.logo}
                            alt=""
                            className="logo-img"
                        />
                        <span className="logo-text">
                            {PROJECT_DETAILS.name}
                        </span>
                        <span className="version">
                            {PROJECT_DETAILS.version}
                        </span>
                    </div>
                    <div className="nav-links">
                        <a href="#features">Features</a>
                        <a href="#guide">Guide</a>
                        <a
                            href={PROJECT_DETAILS.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            GitHub
                        </a>
                        <ThemeToggle />
                    </div>
                </div>
            </nav>

            <header className="hero">
                <div className="container">
                    <h1 className="hero-title">{PROJECT_DETAILS.tagline}</h1>
                    <p className="hero-description">
                        {PROJECT_DETAILS.description}
                    </p>
                    <div className="hero-actions">
                        <div className="copy-block">
                            <code>{COMMANDS.install}</code>
                            <CopyButton text={COMMANDS.install} />
                        </div>
                        <div className="action-buttons">
                            <a href="#guide" className="btn btn-primary">
                                Get Started
                            </a>
                            <a
                                href={PROJECT_DETAILS.githubUrl}
                                className="btn btn-outline"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                Documentation
                            </a>
                        </div>
                    </div>
                </div>
            </header>

            <section id="features" className="features">
                <div className="container">
                    <h2 className="section-title">Features</h2>
                    <div className="features-grid">
                        <div className="feature-card">
                            <h3>Bypasses Protection</h3>
                            <p>
                                Uses Selenium with headless Chrome to handle
                                Cloudflare and dynamic JavaScript-rendered
                                content.
                            </p>
                        </div>
                        <div className="feature-card">
                            <h3>Smart Scrolling</h3>
                            <p>
                                Incremental scrolling with patience ensures all
                                lazy-loaded images are captured perfectly.
                            </p>
                        </div>
                        <div className="feature-card">
                            <h3>Organized Output</h3>
                            <p>
                                Automatically creates a structured directory
                                hierarchy for your comics.
                            </p>
                        </div>
                        <div className="feature-card">
                            <h3>PDF Generation</h3>
                            <p>
                                Optionally convert downloaded images into a
                                single, beautifully named PDF file.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section id="guide" className="guide">
                <div className="container">
                    <h2 className="section-title">Getting Started</h2>

                    <div className="guide-step">
                        <h3>1. Prerequisites</h3>
                        <p>
                            Ensure you have <strong>Python 3.8+</strong> and{" "}
                            <strong>Google Chrome</strong> installed.
                        </p>
                    </div>

                    <div className="guide-step">
                        <h3>2. Installation</h3>
                        <div className="copy-block">
                            <code>{COMMANDS.install}</code>
                            <CopyButton text={COMMANDS.install} />
                        </div>
                    </div>

                    <div className="guide-step">
                        <h3>3. Usage</h3>
                        <p>
                            Download a specific issue with professional options:
                        </p>
                        <div className="copy-block usage-block">
                            <pre>
                                <code>{COMMANDS.usageExample}</code>
                            </pre>
                            <CopyButton text={COMMANDS.usageExample} />
                        </div>

                        <div className="options-grid">
                            <div>
                                <strong>-o, --output</strong>
                                <p>Output directory (default: Comics)</p>
                            </div>
                            <div>
                                <strong>-t, --threads</strong>
                                <p>Number of download threads (default: 1)</p>
                            </div>
                            <div>
                                <strong>--pdf</strong>
                                <p>Combine images into a single PDF</p>
                            </div>
                            <div>
                                <strong>--headless</strong>
                                <p>Run browser in background</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="author">
                <div className="container">
                    <div className="author-card">
                        <div className="author-content">
                            <h2>About the Author</h2>
                            <p className="author-bio">{AUTHOR_DETAILS.bio}</p>

                            <div className="skills-tags">
                                {AUTHOR_DETAILS.skills.map((skill) => (
                                    <span key={skill} className="skill-tag">
                                        {skill}
                                    </span>
                                ))}
                            </div>

                            <div className="social-links-minimal">
                                {AUTHOR_DETAILS.socials.map((social) => (
                                    <a
                                        key={social.name}
                                        href={social.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="social-link"
                                    >
                                        <img
                                            src={social.icon}
                                            alt=""
                                            className="social-icon"
                                        />
                                        <span className="social-name">
                                            {social.name}
                                        </span>
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <footer className="footer">
                <div className="container">
                    <div className="footer-content">
                        <p>
                            &copy; {new Date().getFullYear()}{" "}
                            {PROJECT_DETAILS.name}. Developed by{" "}
                            {AUTHOR_DETAILS.name}.
                        </p>
                        <div className="footer-links">
                            <a
                                href={PROJECT_DETAILS.pypiUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                PyPI
                            </a>
                            <a
                                href={PROJECT_DETAILS.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                Source
                            </a>
                        </div>
                    </div>
                    <p className="ai-notice">Built with AI assistance.</p>
                </div>
            </footer>
        </div>
    );
}

export default App;
