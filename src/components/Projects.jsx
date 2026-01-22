import { projectsData } from '../data/projects';
import ProjectCard from './ProjectCard';

const Projects = () => {
    return (
        <section id="projects" className="projects section">
            <div className="container">
                <h2 className="section-title center">Projects</h2>
                <div className="projects-grid">
                    {projectsData.map((project, index) => (
                        <ProjectCard key={project.id} project={project} delay={index} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
