import { content } from '../data/content';

const Footer = () => {
    // Scroll Button is handled in separate component (ScrollButton.jsx) now for cleaner code
    // The previous implementation had a inactive button here.

    return (
        <footer className="footer">
            <div className="container footer-content">
                <div className="footer-copy">
                    {content.footer.copyright}
                </div>
            </div>
        </footer>
    );
};

export default Footer;
