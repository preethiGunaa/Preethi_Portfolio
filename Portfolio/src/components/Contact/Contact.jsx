import React from 'react'
import emailIcon from "../../assets/contact/emailIcon.png";
import linkedinIcon from "../../assets/contact/linkedinIcon.png";
import githubIcon from "../../assets/contact/githubIcon.png";

import styles from "./Contact.module.css";
const Contact = () => {
    return (<footer id='contact' className={styles.container}>
        <div className={styles.text}>
            <h2>Contact</h2>
            <p>Feel free to reach out</p>
        </div>
        <ul className={styles.links}>
            <li className={styles.link}><img src={emailIcon} alt="Email Icon" />
                <a href="mailto:preethipreethi3733@gmail.com">My Email</a>
            </li>
            <li className={styles.link}><img src={linkedinIcon} alt="Linkedin Icon" />
                <a href="https://www.linkedin.com/in/preethi1805/">My Linkedin</a>
            </li>
            <li className={styles.link}><img src={githubIcon} alt="Github Icon" />
                <a href="https://github.com/preethiGunaa">My Github</a>
            </li>
        </ul>
    </footer>);
}

export default Contact