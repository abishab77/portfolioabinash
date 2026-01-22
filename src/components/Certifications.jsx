import { content } from '../data/content';
import { ArrowSquareOut } from '@phosphor-icons/react';

const Certifications = () => {
    const { title, list } = content.certifications;

    return (
        <section id="certifications" className="section">
            <div className="container">
                <h2 className="section-title center">{title}</h2>
                <div className="certs-grid">
                    {list.map((cert, index) => (
                        <div key={index} className="cert-card fade-in-section animate-in">
                            <div className="cert-content">
                                <h3>{cert.title}</h3>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                                    <span className="cert-issuer">{cert.issuer}</span>
                                    {cert.date && <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontFamily: 'var(--font-heading)' }}>{cert.date}</span>}
                                </div>
                                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1rem', lineHeight: '1.5' }}>{cert.skills}</p>
                                <div className="cert-details">
                                    <a href={cert.link} target="_blank" rel="noreferrer" className="cert-link">View Credential <ArrowSquareOut weight="bold" /></a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Certifications;
