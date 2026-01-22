import { ArrowRight } from '@phosphor-icons/react';
import { Link } from 'react-router-dom';

const ProjectCard = ({ project, delay }) => {
    // Find thumbnail.png for home page, or use first image as fallback
    const getThumbnailImage = () => {
        if (!project.images || project.images.length === 0) {
            return "url('/assets/project-placeholder.png')";
        }

        // Look for thumbnail.png in the images array
        const thumbnail = project.images.find(img => img.includes('thumbnail.png'));
        const imageUrl = thumbnail || project.images[0];

        return `url("${imageUrl}")`;
    };

    const thumbStyle = { backgroundImage: getThumbnailImage() };

    const isProduct = project.badge === "SaaS Product";
    const highlightClass = isProduct ? 'highlight-product' : (project.isFreelance ? 'highlight-project' : '');
    const badgeText = project.badge || (project.isFreelance ? 'Freelance' : null);

    return (
        <article
            className={`project-card ${highlightClass} fade-in-section animate-in`}
            data-badge={badgeText} // We will use CSS attr() content for the pseudo-element in refined CSS
        >
            <div className="project-thumb" style={thumbStyle}></div>
            <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.description}</p>
                <div className="project-stack">
                    {project.stack.map((tech, i) => (
                        <span key={i}>{tech}</span>
                    ))}
                </div>
                <div className="project-links">
                    <span className="link-item">View Details <ArrowRight size={16} /></span>
                </div>
            </div>
            <Link to={`/project/${project.id}`} className="project-card-link" aria-label="View Project"></Link>
        </article>
    );
};

export default ProjectCard;
