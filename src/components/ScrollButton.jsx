import { useState, useEffect } from 'react';
import { ArrowUp } from '@phosphor-icons/react';

const ScrollButton = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const toggleVisibility = () => {
            if (window.pageYOffset > 300) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };

        window.addEventListener('scroll', toggleVisibility);
        return () => window.removeEventListener('scroll', toggleVisibility);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <button
            className="scroll-top"
            onClick={scrollToTop}
            style={{
                display: isVisible ? 'flex' : 'none',
                opacity: isVisible ? 1 : 0
            }}
            aria-label="Scroll to top"
        >
            <ArrowUp weight="bold" />
        </button>
    );
};

export default ScrollButton;
