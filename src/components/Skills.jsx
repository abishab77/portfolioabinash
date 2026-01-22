import { Coffee, Database, Code, Robot, GitBranch, Lightning, GearSix } from '@phosphor-icons/react';
import { content } from '../data/content';

const iconMap = {
    Coffee: <Coffee weight="fill" color="#f89820" />,
    Database: <Database weight="fill" color="#00758f" />,
    Code: <Code weight="fill" color="#e34c26" />,
    Robot: <Robot weight="fill" color="#2D6CDF" />,
    GitBranch: <GitBranch weight="fill" color="#f1502f" />,
    Lightning: <Lightning weight="fill" color="#FFD700" />,
    GearSix: <GearSix weight="fill" color="#FF6600" />
};

const Skills = () => {
    const { title, list } = content.skills;

    return (
        <section id="skills" className="skills section bg-alt">
            <div className="container">
                <h2 className="section-title center">{title}</h2>
                <div className="skills-grid">
                    {list.map((skill, index) => (
                        <div key={index} className="skill-card fade-in-section animate-in">
                            {iconMap[skill.icon]}
                            <h3>{skill.title}</h3>
                            <p>{skill.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
