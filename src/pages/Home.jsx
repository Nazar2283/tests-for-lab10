import { useState } from 'react';
import { skillsData, projectsData, coursesData } from '../data/data';
import ProjectCard from '../components/ProjectCard';
import styles from './Home.module.css';

function Home({ theme }) {
    const [searchQuery, setSearchQuery] = useState("");

    // Фільтрація даних
    const filteredSkills = skillsData.filter(s => s.name.toLowerCase().includes(searchQuery.toLowerCase()));
    const filteredProjects = projectsData.filter(p => p.title.toLowerCase().includes(searchQuery.toLowerCase()));
    const filteredCourses = coursesData.filter(t => t.title.toLowerCase().includes(searchQuery.toLowerCase()));

    const cardClass = `${styles.card} ${theme === 'dark' ? styles.darkCard : ''}`;

    return (
        <main className="container">
            <section className="section">
                <input 
                    type="text" 
                    placeholder="Пошук навичок або проєктів..." 
                    className={`${styles.input} ${cardClass}`} 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
            </section>

            <section className="section">
                <h2>Про мене</h2>
                <p>Я студент, який цікавиться веб-розробкою, програмуванням та сучасними технологіями.</p>
            </section>

            <section className="section">
                <h2>Навички</h2>
                <div className="grid">
                    <article className={cardClass}>
                        <h3>Технічні та Soft навички</h3>
                        <ul>
                            {filteredSkills.map(s => <li key={s.id}>{s.name} <small>({s.type})</small></li>)}
                        </ul>
                    </article>
                </div>
            </section>

            <section className="section">
                <h2>Проєкти</h2>
                <div className="grid">
                    {filteredProjects.map(p => <ProjectCard key={p.id} {...p} theme={theme} />)}
                </div>
            </section>

            <section className="section">
                <h2>Освіта</h2>
                <div className="grid">
                    <article className={cardClass}>
                        <h3>Університет</h3>
                        <p><strong>Спеціальність:</strong> Біомедична інженерія</p>
                        <p><strong>Період:</strong> 2025–2026</p>
                    </article>
                    <article className={cardClass}>
                        <h3>Курси</h3>
                        <ol>
                            {filteredCourses.map(c => <li key={c.id}>{c.title}</li>)}
                        </ol>
                    </article>
                </div>
            </section>
        </main>
    );
}
export default Home;