import styles from './Home.module.css';

function Contacts({ theme }) {
    const cardClass = `${styles.card} ${theme === 'dark' ? styles.darkCard : ''}`;

    return (
        <main className="container">
            <section className="section">
                <h2>Зв'язатися зі мною</h2>
                <address className={cardClass}>
                    <p><strong>Email:</strong> <a href="mailto:nazar@email.com">nazar@email.com</a></p>
                    <p><strong>Телефон:</strong> <a href="tel:+380000000000">+38 (000) 000-00-00</a></p>
                    <p><strong>GitHub:</strong> <a href="https://github.com/" target="_blank" rel="noreferrer">github.com/nazar</a></p>
                    <p><strong>Telegram:</strong> <a href="https://t.me/" target="_blank" rel="noreferrer">@nazar</a></p>
                </address>
            </section>
        </main>
    );
}
export default Contacts;