import styles from './Footer.module.css';

function Footer({ theme }) {
    return (
        <footer className={`${styles.footer} ${theme === 'dark' ? styles.darkFooter : ''}`}>
            <p>&copy; 2026 Назар. Усі права захищено.</p>
        </footer>
    );
}
export default Footer;