import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Moon, Sun, List, X } from '@phosphor-icons/react';

const Navbar = () => {
    const [isDark, setIsDark] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        // Check local storage or system preference
        const storedTheme = localStorage.getItem('theme');
        if (storedTheme === 'dark') {
            setIsDark(true);
            document.body.classList.add('dark-theme');
        }
    }, []);

    const toggleTheme = () => {
        const newTheme = !isDark;
        setIsDark(newTheme);
        if (newTheme) {
            document.body.classList.add('dark-theme');
            localStorage.setItem('theme', 'dark');
        } else {
            document.body.classList.remove('dark-theme');
            localStorage.setItem('theme', 'light');
        }
    };

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const closeMenu = () => {
        setIsMenuOpen(false);
    };

    const [activeSection, setActiveSection] = useState('home');

    useEffect(() => {
        const handleScroll = () => {
            const sections = ['hero', 'about', 'skills', 'projects', 'experience', 'certifications', 'contact'];
            let current = '';

            for (const section of sections) {
                const element = document.getElementById(section);
                if (element) {
                    const rect = element.getBoundingClientRect();
                    // Check if section is in viewport (near top)
                    if (rect.top <= 150 && rect.bottom >= 150) {
                        current = section;
                        break;
                    }
                }
            }
            if (current) setActiveSection(current);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Helper for hash links
    const handleNavClick = (e, id) => {
        if (location.pathname === '/') {
            e.preventDefault();
            const element = document.getElementById(id);
            if (element) {
                const headerOffset = 80;
                const elementPosition = element.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                window.scrollTo({ top: offsetPosition, behavior: "smooth" });
                closeMenu();
                setActiveSection(id);
            }
        } else {
            // Allow default behavior (navigate to /#id)
            closeMenu();
        }
    };

    return (
        <header className="header">
            <nav className="nav container">
                <Link to="/" className="logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>&lt;Dev/&gt;</Link>

                <div className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
                    <Link to="/#about" className={`nav-link ${activeSection === 'about' ? 'active-link' : ''}`} onClick={(e) => handleNavClick(e, 'about')}>About</Link>
                    <Link to="/#skills" className={`nav-link ${activeSection === 'skills' ? 'active-link' : ''}`} onClick={(e) => handleNavClick(e, 'skills')}>Skills</Link>
                    <Link to="/#projects" className={`nav-link ${activeSection === 'projects' ? 'active-link' : ''}`} onClick={(e) => handleNavClick(e, 'projects')}>Projects</Link>
                    <Link to="/#experience" className={`nav-link ${activeSection === 'experience' ? 'active-link' : ''}`} onClick={(e) => handleNavClick(e, 'experience')}>Experience</Link>
                    <Link to="/#certifications" className={`nav-link ${activeSection === 'certifications' ? 'active-link' : ''}`} onClick={(e) => handleNavClick(e, 'certifications')}>Certificates</Link>

                    <div className="nav-actions">
                        <button id="themeToggle" className="theme-toggle" aria-label="Toggle Dark Mode" onClick={toggleTheme}>
                            {isDark ? <Sun weight="bold" /> : <Moon weight="bold" />}
                        </button>
                        <Link to="/#contact" className="btn btn-primary nav-cta" onClick={(e) => handleNavClick(e, 'contact')}>Contact Me</Link>
                    </div>
                </div>

                <div class="mobile-controls">
                    <button id="themeToggleMobile" class="theme-toggle mobile-only" aria-label="Toggle Dark Mode" onClick={toggleTheme}>
                        {isDark ? <Sun weight="bold" /> : <Moon weight="bold" />}
                    </button>
                    <button class="mobile-toggle" aria-label="Toggle Navigation" onClick={toggleMenu}>
                        {isMenuOpen ? <X weight="bold" /> : <List weight="bold" />}
                    </button>
                </div>
            </nav>
        </header>
    );
};

export default Navbar;
