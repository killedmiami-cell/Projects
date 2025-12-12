import React from 'react';
import SkillCard from '../components/SkillCard';
import '../../styles/About.css';

const skills = [
  { name: 'HTML', level: 'Advanced' },
  { name: 'CSS', level: 'Advanced' },
  { name: 'JavaScript', level: 'Advanced' },
  { name: 'React', level: 'Intermediate' },
  { name: 'Python Basics', level: 'Beginner' },
  { name: 'Java Basics', level: 'Beginner' },
  { name: 'Dart Basics', level: 'Beginner' },
];

const About = () => {
  return (
    <section className="about-section" id="about">
      <div className="container">
        <h2 className="section-title" data-aos="fade-down">About Me</h2>
        <div className="about-content">
          <div className="about-info" data-aos="fade-right">
            <p>Привет! Я — [ Марал], увлечённый Frontend-разработчик с хорошим чувством стиля и любовью к созданию удобных и привлекательных пользовательских интерфейсов. Я специализируюсь на создании адаптивных и интерактивных веб-приложений с использованием современных технологий.</p>
            <p>Моё путешествие в веб-разработке началось с любопытства к тому, как работают сайты, и быстро переросло в страсть — оживлять идеи с помощью кода. Мне нравится изучать новые технологии и постоянно улучшать свои навыки, чтобы создавать качественные, быстрые и красивые веб-решения.</p>
            <div className="info-card">
              <h3>Facts About Me</h3>
              <ul>
                <li><strong>Location:</strong> Your City, Country</li>
                <li><strong>Interests:</strong> Web Development, UI/UX Design, Gaming, Reading</li>
                <li><strong>Currently Learning:</strong> Advanced React Patterns, Node.js</li>
              </ul>
            </div>
          </div>
          <div className="skills-section" data-aos="fade-left">
            <h3 className="skills-title">My Skills</h3>
            <div className="skills-grid">
              {skills.map((skill, index) => (
                <SkillCard key={index} skill={skill} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

