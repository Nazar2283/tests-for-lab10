import styles from './ProjectCard.module.css';

function ProjectCard({ title, desc, img, theme }) {
    return (
        <article className={`${styles.card} ${theme === 'dark' ? styles.darkCard : ''}`}>
            <img src={img} alt={title} className={styles.img} />
            <h3>{title}</h3>
            <p>{desc}</p>
        </article>
    );
}
export default ProjectCard;