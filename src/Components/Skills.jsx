import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import SkillBox from './SkillBox.jsx'; // your existing code component
import "./styles/Skills.css";

function Skills() {
  return (
    <Container className="mt-5 skills-section">
      <Row className="align-items-center">

        {/* Left Side Content */}
        <Col md={5} className="mb-4 mb-md-0">
        <p className="small-text">My Skills</p>
          <h2 className=" hero-heading text-white">
            Technical Expertise & Core Skill Set
          </h2>

          <p className="section-content">
           I bring 6+ years of experience in building responsive, scalable, and high-performing web applications using React.js and modern frontend technologies. My focus is on clean architecture, reusable components, performance optimization, and delivering seamless digital experiences.
          </p>

         
        </Col>

        {/* Right Side Skill Boxes */}
        <Col md={7}>
          <SkillBox />
        </Col>

      </Row>
    </Container>
  );
}

export default Skills;