import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Contacts from './pages/Contacts';

function App() {
    const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');

    // Оновлюємо клас на body при зміні теми
    useEffect(() => {
        document.body.className = theme === 'dark' ? 'dark-mode' : '';
        localStorage.setItem('theme', theme);
    }, [theme]);

    const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');

    return (
        <BrowserRouter>
            <Header theme={theme} toggleTheme={toggleTheme} />
            <Routes>
                <Route path="/" element={<Home theme={theme} />} />
                <Route path="/contacts" element={<Contacts theme={theme} />} />
            </Routes>
            <Footer theme={theme} />
        </BrowserRouter>
    );
}

export default App;