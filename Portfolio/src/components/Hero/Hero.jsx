import React from 'react'
import heroImage from '../../assets/hero/heroImage.png';
import styles from "./hero.module.css"
const Hero = () => {
    return <section className={styles.container}>
        <div className={styles.content}>
            <h1 className={styles.title}>Hi, I'm Preethi</h1>
            <p className={styles.description}> A Full Stack Developer with 2 years of experience
                in front-end technologies, specializing in
                building responsive and visually appealing user
                interfaces. Currently expanding expertise in
                back-end development to deliver complete
                end-to-end solutions. </p>
            <a href="mailto:preethipreethi3733@gmail.com" className={styles.contactBtn}>Contact Me</a>

        </div>
        <img src={heroImage} alt="Hero-img" className={styles.heroImg} />
        <div className={styles.topBlur} />
        <div className={styles.bottomBlur} />
    </section>
}

export default Hero