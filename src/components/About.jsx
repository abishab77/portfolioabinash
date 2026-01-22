import { UserCircle } from '@phosphor-icons/react';
import { content } from '../data/content';

const About = () => {
    const { title, paragraph1, paragraph2, education, interests } = content.about;

    return (
        <section id="about" className="about section">
            <div className="container about-grid">
                <div className="about-image-wrapper fade-in-section animate-in">
                    <div className="about-image-placeholder">
                        <UserCircle />
                    </div>
                </div>
                <div className="about-content fade-in-section delay-1 animate-in">
                    <h2 className="section-title">{title}</h2>
                    <p className="about-text" dangerouslySetInnerHTML={{ __html: paragraph1 }}></p>
                    <p className="about-text" dangerouslySetInnerHTML={{ __html: paragraph2 }}></p>

                    <div className="about-info">
                        <div className="info-item">
                            <h3 className="info-title">{education.title}</h3>
                            <p style={{ color: 'var(--text-secondary)' }}>{education.value}</p>
                        </div>
                        <div className="info-item">
                            <h3 className="info-title">{interests.title}</h3>
                            <p style={{ color: 'var(--text-secondary)' }}>{interests.value}</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
