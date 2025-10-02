import React from 'react';

import html from "../../assets/skills/html.png";
import css from "../../assets/skills/css.png";
import js from "../../assets/skills/js.png";
import java from "../../assets/skills/java.png";
import reactLogo from "../../assets/skills/react.png";
import sql from "../../assets/skills/sql.png";
import figma from "../../assets/skills/figma.png";
import tailwind from "../../assets/skills/tailwindcss.png";
import codsoftImg from "../../assets/history/codsoft.png";
import mcImg from "../../assets/history/mc.png";
import girlImg from "../../assets/history/girl.png";

import styles from "./Experience.module.css"
const skills = [
    { title: "HTML", image: html },
    { title: "CSS", image: css },
    { title: "JavaScript", image: js },
    { title: "Java", image: java },
    { title: "React", image: reactLogo },
    { title: "SQL", image: sql },
    { title: "Figma", image: figma },
    { title: "Tailwind", image: tailwind }
];

const History = [
    {
        "role": "Java Programming Intern",
        "organisation": "Codsoft",
        "startDate": "Dec, 2024",
        "endDate": "Jan, 2025",
        "experiences": [
            "Completed hands-on tasks and mini-projects using Java",
            "Gained practical exposure in data structures",
        ],
        "imageSrc": codsoftImg
    },
    {
        "role": "App Developer Intern",
        "organisation": "Mentor Circuits",
        "startDate": "Jun, 2025",
        "endDate": "July, 2025",
        "experiences": [
            "Developed a real time mobile application for control units",
            "Gained practical exposure in flutter",
        ],
        "imageSrc": mcImg
    },
    {
        "role": "Student Developer",
        "organisation": "Personal & College Projects",
        "startDate": "Jun, 2023",
        "endDate": "Present",
        "experiences": [
            "Designed and developed multiple frontend projects",
            "Actively improving skills in fullstack development"
        ],
        "imageSrc": girlImg
    }
]
export const Experience = () => {
    return (
        <section id="experience" className={styles.container}>
            <h2 className={styles.title}>Experience</h2>
            <div className={styles.content}>
                <div className={styles.skills}>
                    {skills.map((skill, id) => (
                        <div key={id} className={styles.skill}>
                            <div className={styles.skillImageContainer}>
                                <img src={skill.image} alt={skill.title} className={styles.skillImage} />
                            </div>
                            <p>{skill.title}</p>
                        </div>
                    ))}
                </div>
                <ul className={styles.history}>
                    {History.map((historyItem, id) => (
                        <li key={id} className={styles.historyItem}>
                            <img src={historyItem.imageSrc} alt="" />
                            <div className={styles.historyItemDetails}>
                                <h3>{`${historyItem.role}, ${historyItem.organisation}`}</h3>
                                <p>{`${historyItem.startDate} - ${historyItem.endDate}`}</p>
                                <ul className={styles.detail} >{historyItem.experiences.map((experience, id) => {
                                    return <li key={id}>{experience}</li>
                                })}</ul>
                            </div>
                        </li>
                    ))}
                </ul>

            </div>
        </section>
    )
}

export default Experience;

