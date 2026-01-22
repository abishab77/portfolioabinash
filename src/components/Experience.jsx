import { content } from '../data/content';

const Experience = () => {
    const { title, list } = content.experience;

    return (
        <section id="experience" className="experience section bg-alt">
            <div className="container">
                <h2 className="section-title center">{title}</h2>
                <div className="timeline">
                    {list.map((item, index) => (
                        <div key={index} className={`timeline-item fade-in-section animate-in ${index > 0 ? 'delay-1' : ''}`}>
                            <div className="timeline-marker"></div>
                            <div className="timeline-content">
                                <div className="timeline-date">{item.date}</div>
                                <h3 className="timeline-role">{item.role}</h3>
                                <span className="timeline-org">{item.org}</span>
                                <p>{item.desc}</p>

                                {item.bullets && (
                                    <ul className="timeline-details" style={{ marginTop: '0.5rem', paddingLeft: '1rem', listStyle: 'disc' }}>
                                        {item.bullets.map((bullet, i) => <li key={i}>{bullet}</li>)}
                                    </ul>
                                )}

                                {item.certificateLink && (
                                    <div style={{ marginTop: '0.5rem' }}>
                                        <a href={item.certificateLink} className="btn btn-outline" target="_blank" rel="noreferrer"
                                            style={{ fontSize: '0.8rem', padding: '0.4rem 0.8rem' }}>
                                            {item.certificateLabel}
                                        </a>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
