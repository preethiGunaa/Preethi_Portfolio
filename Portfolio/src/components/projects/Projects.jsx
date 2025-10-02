import React from 'react'
import project from "../../assets/projects/project.png";
import ProjectCard from "./ProjectCard";
import styles from "./Projects.module.css"
const projects = [
    {
        "title": "Password Generator",
        "imageSrc": project,
        "description": "This is a password generator application for control units",
        "skills": ["Flutter", "Dart", "figma"],
        "demo": "https://www.example.com",
        "source": "https://github.com/preethiGunaa/flutter_password_generator.git"
    },
    {
        "title": "Job seeking Portal",
        "imageSrc": project,
        "description": "This is a job seeking portal where employees ca apply for various job roles",
        "skills": ["React", "Tailwind", "Json"],
        "demo": "https://www.example.com",
        "source": "https://github.com/preethiGunaa/React_jobs.git"
    },
    {
        "title": "Expense Tracker",
        "imageSrc": project,
        "description": "This is a project made to calculate our daily expenses respectively.",
        "skills": ["React", "tailwind", "json"],
        "demo": "https://www.example.com",
        "source": "https://github.com/preethiGunaa/react-expense-tracker.git"
    }
]
const Projects = () => {
    return <section className={styles.container} id="projects">
        <h2 className={styles.title}>Projects</h2>
        <div className={styles.projects}>
            {
                projects.map((project, id) => {
                    return (
                        <ProjectCard key={id} project={project} />
                    );
                })
            }
        </div>
    </section>
};

export default Projects;