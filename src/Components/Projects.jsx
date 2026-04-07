import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import { FaLink } from "react-icons/fa";
import "./styles/Projects.css";

import project1 from "../assets/images/healthcare-websites.jpg";
import project2 from "../assets/images/cosmetic.png";
import project3 from "../assets/images/interior.jpeg";
import project4 from "../assets/images/login.png";
import project5 from "../assets/images/ecommerce.jpg";
import project6 from "../assets/images/dashboard.png";

function Projects() {

  const projectData = [
    { title: "Healthcare Websites", image: project1 },
    { title: "Cosmetic Websites", image: project2 },
    { title: "Interior Wrbsites", image: project3 },
    { title: "Login Form", image: project4 },
    { title: "Ecommerce Websites", image: project5 },
    { title: "Dashboard", image: project6 },
  ];

  return (
    <section className="projects-section">
      <Container>
        <Col md={{ span: 9, offset: 1 }} className="mb-5">
        <h2 className="text-center project-heading hero-heading">My Projects</h2>
        <p className="text-center">Here are some of the projects I’ve built using modern frontend technologies. These works highlight my ability to create scalable, responsive, and visually engaging web applications.</p>
       </Col>
        <Row>
          {projectData.map((project, index) => (
            <Col md={4} sm={6} className="mb-3 p-3" key={index}>
              <Card className="project-card">
                <Card.Img variant="top" src={project.image} />
                <Card.Body>
                  <Card.Title className="text-center">
                    {project.title}
                  </Card.Title>

                  <div className="project-footer">
                    <span className="view-code">View Code</span>
                    <div className="icon-circle">
                      <FaLink />
                    </div>
                  </div>

                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

      </Container>
    </section>
  );
}

export default Projects;