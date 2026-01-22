import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { projectsData } from '../data/projects';
import { ArrowLeft, Moon, Sun, List, X, GithubLogo, ArrowSquareOut } from '@phosphor-icons/react';

// Use a simplified Navbar for this page or the main one? 
// The design used the main navbar but with specific links in the HTML version. 
// I'll reuse the Main Navbar logic but maybe we should just include the Navbar component here too?
// The Navbar component I built has hash links "#about". 
// On a separate page, "#about" won't work unless we handle it (e.g., redirect to home/#about).
// My Navbar component handled that check: `if (location.pathname !== '/')`.
// So I can just reuse the Navbar component!

import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ScrollButton from '../components/ScrollButton';

const ProjectDetails = () => {
    const { id } = useParams();
    const [project, setProject] = useState(null);
    const [mainImage, setMainImage] = useState('');
    const [isSliding, setIsSliding] = useState(false);
    const [userInteracted, setUserInteracted] = useState(false);

    useEffect(() => {
        const found = projectsData.find(p => p.id === id);
        if (found) {
            setProject(found);
            if (found.images && found.images.length > 0) {
                // Get first non-thumbnail image for detail page
                const detailImages = found.images.filter(img => !img.includes('thumbnail.png'));
                setMainImage(detailImages.length > 0 ? detailImages[0] : found.images[0]);
            } else {
                setMainImage('/assets/project-placeholder.png');
            }
        }
    }, [id]);

    // Slideshow effect
    useEffect(() => {
        if (!project || !project.images || project.images.length <= 1 || userInteracted) return;

        // Filter out thumbnail.png for slideshow
        const detailImages = project.images.filter(img => !img.includes('thumbnail.png'));
        if (detailImages.length <= 1) return;

        const interval = setInterval(() => {
            setIsSliding(true); // Start fade out

            setTimeout(() => {
                setMainImage(prev => {
                    const currentIndex = detailImages.indexOf(prev);
                    const nextIndex = (currentIndex + 1) % detailImages.length;
                    return detailImages[nextIndex];
                });
                setIsSliding(false); // Fade in
            }, 500); // Wait for fade out to finish

        }, 3000);

        return () => clearInterval(interval);
    }, [project, userInteracted]);


    if (!project) {
        return (
            <>
                <Navbar />
                <main className="container" style={{ paddingTop: '100px', minHeight: '60vh', textAlign: 'center' }}>
                    <h2>Loading or Project Not Found...</h2>
                    <Link to="/" className="btn btn-primary" style={{ marginTop: '2rem' }}>Go Home</Link>
                </main>
                <Footer />
            </>
        );
    }

    // Determine safe links
    const codeLink = project.links?.code || "#";
    const liveLink = project.links?.live || "#";

    return (
        <>
            <Navbar />
            <main>
                {/* Project Hero */}
                <section className="details-hero">
                    <div className="container fade-in-section animate-in">
                        <Link to="/#projects" className="text-button" style={{ marginBottom: '1rem' }}><ArrowLeft /> Back to Portfolio</Link>
                        <h1 id="p-title" className="details-title">{project.title}</h1>
                        <div className="details-meta">
                            {project.isFreelance && (
                                <span id="p-category" className="details-badge">Freelance</span>
                            )}
                        </div>
                        <div id="p-links" style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
                            {codeLink && codeLink !== "#" && (
                                <a href={codeLink} className="btn btn-outline" target="_blank" rel="noreferrer"><GithubLogo /> View Code</a>
                            )}
                            {liveLink && liveLink !== "#" && (
                                <a href={liveLink} className="btn btn-primary" target="_blank" rel="noreferrer"><ArrowSquareOut /> Live Demo</a>
                            )}
                        </div>
                    </div>
                </section>

                {/* Project Content */}
                <section className="details-content container">
                    <div className="details-grid">

                        {/* Gallery */}
                        <div className={`details-gallery fade-in-section animate-in delay-1 project-gallery-layout ${project.galleryLayout === 'mobile' ? 'gallery-mobile' : 'gallery-landscape'}`} id="p-gallery">
                            <div className="main-image-wrapper">
                                <img
                                    src={mainImage}
                                    alt={`${project.title} Main View`}
                                    style={{
                                        opacity: isSliding ? 0 : 1,
                                        transition: 'opacity 0.5s ease'
                                    }}
                                />
                            </div>

                            <div className="sub-images-grid">
                                {(project.images || [])
                                    .filter(img => !img.includes('thumbnail.png'))
                                    .map((img, idx) => (
                                        <div key={idx} className="sub-image-wrapper">
                                            <img
                                                src={img}
                                                alt={`Detail ${idx}`}
                                                onClick={() => {
                                                    setMainImage(img);
                                                    setUserInteracted(true);
                                                }}
                                                style={{ cursor: 'pointer' }}
                                            />
                                        </div>
                                    ))}
                            </div>
                        </div>

                        <aside className="details-sidebar fade-in-section animate-in delay-2">
                            <h3>Overview</h3>
                            <p className="about-text" style={{ marginBottom: '1.5rem' }}>
                                {project.detailedOverview || project.description}
                            </p>

                            {project.features && (
                                <>
                                    <h3>Key Features</h3>
                                    <ul style={{ listStyle: 'disc', paddingLeft: '1.2rem', marginBottom: '1.5rem', color: 'var(--text-secondary)' }}>
                                        {project.features.map((feature, i) => (
                                            <li key={i} style={{ marginBottom: '0.5rem' }}>{feature}</li>
                                        ))}
                                    </ul>
                                </>
                            )}

                            {project.techDetails && (
                                <>
                                    <h3>Technical Implementation</h3>
                                    <p className="about-text" style={{ marginBottom: '1.5rem' }}>
                                        {project.techDetails}
                                    </p>
                                </>
                            )}

                            <h3>Tech Stack</h3>
                            <div id="p-stack">
                                {project.stack.map((tech, i) => (
                                    <span key={i} className="tech-tag">{tech}</span>
                                ))}
                            </div>
                        </aside>
                    </div>
                </section>
            </main>
            <Footer />
            <ScrollButton />
        </>
    );
};

export default ProjectDetails;
