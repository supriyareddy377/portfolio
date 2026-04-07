import React, { useEffect, useState } from "react";
import { ProgressBar } from "react-bootstrap";
import { FaReact, FaHtml5, FaCss3Alt, FaJs, FaBootstrap, FaWordpress } from "react-icons/fa";
import "./styles/Skills.css";


function SkillBox({ skill, percentage, icon }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let start = 0;
    const interval = setInterval(() => {
      start += 1;
      if (start >= percentage) {
        clearInterval(interval);
      }
      setProgress(start);
    }, 15);

    return () => clearInterval(interval);
  }, [percentage]);

  return (
    <div
      className="skill-card"
      style={{
        background: `conic-gradient(#ff6b00 ${progress * 3.6}deg, #222 ${progress * 3.6}deg)`,
    boxShadow: `0 0 ${progress / 2}px rgba(255, 107, 0, 0.2)`
    }}
    >
      <div className="skill-inner">
        <div className="icon">{icon}</div>
        <h6>{skill}</h6>
        <span>{progress}%</span>
      </div>
    </div>
  );
}

export default function Skills() {

  const skillsData = [
    { skill: "React.js", percentage: 90, icon: <FaReact /> },
    { skill: "JavaScript", percentage: 88, icon: <FaJs /> },
    { skill: "HTML5", percentage: 95, icon: <FaHtml5 /> },
    { skill: "CSS3", percentage: 92, icon: <FaCss3Alt /> },
    { skill: "Bootstrap", percentage: 95, icon: <FaBootstrap /> },
    { skill: "Wordpress", percentage: 90, icon: <FaWordpress /> },
  ];

  return (
    <div className="container mt-5">
      <div className="skills-grid">
        {skillsData.map((item, index) => (
          <SkillBox
            key={index}
            skill={item.skill}
            percentage={item.percentage}
            icon={item.icon}
          />
        ))}
      </div>
    </div>
  );
}