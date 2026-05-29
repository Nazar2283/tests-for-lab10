import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import styles from './Header.module.css';

function Header({ theme, toggleTheme }) {
    // Реактивний стан для мобільного меню
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <header className={`${styles.header} ${theme === 'dark' ? styles.darkHeader : ''}`}>
            <div className={styles.headerTop}>
                <div className={styles.userInfo}>
                    <img src="https://deti-online.com/i/d/28/50082/main/kak-narisovat-minona-boba-color.jpg" className={styles.avatar} alt="Фото" />
                    <div>
                        <p className={styles.subtitle}>Student Portfolio</p>
                        <h1 className={styles.title}>Назар Дорошенко</h1>
                    </div>
                </div>
                
                <div className={styles.actions}>
                    <button onClick={toggleTheme} className="btn">Тема</button>
                    {/* Кнопка-бургер */}
                    <button className={styles.burger} onClick={() => setMenuOpen(!menuOpen)}>
                        {menuOpen ? '✖' : '☰'}
                    </button>
                </div>
            </div>
            
            {/* Навігація з класом open, якщо меню відкрите */}
            <nav aria-label="Головна навігація" className={`${styles.nav} ${theme === 'dark' ? styles.darkNav : ''} ${menuOpen ? styles.open : ''}`}>
                <ul>
                    {/* При кліку закриваємо меню */}
                    <li><NavLink to="/" onClick={() => setMenuOpen(false)} className={({ isActive }) => isActive ? styles.active : ''}>Головна</NavLink></li>
                    <li><NavLink to="/contacts" onClick={() => setMenuOpen(false)} className={({ isActive }) => isActive ? styles.active : ''}>Контакти</NavLink></li>
                </ul>
            </nav>
        </header>
    );
}
export default Header;