import React from 'react';
import Button from '../components/Button';
import '../../styles/Home.css';
import profilePic from '../assets/profile-pic.jpg'; // Placeholder image

const Home = () => {
  const handleScrollToAbout = () => {
    document.getElementById('about').scrollIntoView({ behavior: 'smooth' });
  };

  const handleScrollToProjects = () => {
    document.getElementById('projects').scrollIntoView({ behavior: 'smooth' });
  };

  const handleScrollToContacts = () => {
    document.getElementById('contacts').scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="home-section" id="home">
      <div className="home-content" data-aos="fade-right">
        <img src={profilePic} alt="Profile" className="profile-pic" />
        <h1 className="name">Your Name</h1>
        <p className="title">Frontend Developer</p>
        <div className="home-buttons">
          <Button primary onClick={handleScrollToAbout}>About Me</Button>
          <Button secondary onClick={handleScrollToProjects}>Projects</Button>
          <Button primary onClick={handleScrollToContacts}>Contacts</Button>
        </div>
      </div>
    </section>
  );
};

export default Home;

