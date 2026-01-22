import { useRef, useEffect } from 'react';
import { content } from '../data/content';

const Hero = () => {
    const { greeting, name, role, subtitle, btnProject, btnContact, codeWindow } = content.hero;

    return (
        <section id="hero" className="hero section">
            <div className="container hero-container">
                <div className="hero-content fade-in-section animate-in">

                    <h1 className="hero-title">{greeting} <span className="highlight-text">{name}</span>,<br />{role}</h1>
                    <p className="hero-subtitle">{subtitle}</p>
                    <div className="hero-cta">
                        <a href="#projects" className="btn btn-primary" onClick={(e) => {
                            e.preventDefault();
                            document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                        }}>{btnProject}</a>
                        <a href="#contact" className="btn btn-outline" onClick={(e) => {
                            e.preventDefault();
                            document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                        }}>{btnContact}</a>
                    </div>
                </div>

                <div className="hero-visual fade-in-section delay-2 animate-in">
                    <div className="code-window">
                        <div className="window-header">
                            <div className="dot red"></div>
                            <div className="dot yellow"></div>
                            <div className="dot green"></div>
                            <span style={{ marginLeft: 'auto', fontSize: '0.8em', opacity: 0.6, color: '#fff' }}>{codeWindow.fileName}</span>
                        </div>
                        <div className="window-body">
                            <span className="code-line"><span className="keyword">public class</span> <span className="class-name">{codeWindow.class}</span> {'{'}</span>
                            <span className="code-line"> <span className="keyword">String</span> vibe = <span className="string">"{codeWindow.vibe}"</span>;</span>
                            <span className="code-line"> </span>
                            <span className="code-line"> <span className="keyword">void</span> <span className="function">{codeWindow.function}</span>() {'{'}</span>
                            <span className="code-line"> <span className="comment">{codeWindow.comment}</span></span>
                            <span className="code-line"> {codeWindow.tools}</span>
                            <span className="code-line"> {codeWindow.action}</span>
                            <span className="code-line"> {'}'}</span>
                            <span className="code-line">{'}'}</span>
                        </div>
                    </div>
                </div>
            </div>
            <div className="hero-bg-decoration"></div>
        </section>
    );
};

export default Hero;
