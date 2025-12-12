import React from 'react';
import '../../styles/SkillCard.css';

const SkillCard = ({ skill }) => {
  return (
    <div className="skill-card" data-aos="zoom-in">
      <h3 className="skill-title">{skill.name}</h3>
      <p className="skill-level">{skill.level}</p>
    </div>
  );
};

export default SkillCard;

