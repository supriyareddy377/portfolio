import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import './styles/Hero.css';
import SocialIcons from "./SocialIcons";
import heroImage from '../assets/images/hero-image.jpg';
import { Typewriter } from "react-simple-typewriter";

function Hero() {
  return (
    <section className="hero-section d-flex align-items-center">
      <Container>
        <Row className="align-items-center">

          {/* Left Side Content */}
          <Col lg={6} md={12} className="text-center text-lg-start mb-4 mb-lg-0">
            <p className="hero-text">Hello It's Me</p>
            <h1 className=" hero-heading display-6 fw-bold">
              Supriya Reddy
            </h1>
           
            <h4 className="fw-bold  display-6 mt-4 hero-typing-text">
              And I'm a{" "}
              <span style={{ color: "#ff6b00" }}>
                <Typewriter
                  words={[
                    "Frontend Developer",
                    "React Js Specialist",
                    "UI/UX Enthusiast",
                    "Web Designer"
                  ]}
                  loop={true}
                  cursor
                  cursorStyle="|"
                  typeSpeed={70}
                  deleteSpeed={50}
                  delaySpeed={1500}
                />
              </span>
            </h4>
          

            <p className=" text-white mt-4">
              Front-End Developer with 6+ years of experience specializing in React JS, JavaScript, and responsive design to create user-focused digital solutions.
            </p>

            <div className="mt-4">
              <SocialIcons />
            </div>
          </Col>

          {/* Right Side Image */}
          <Col lg={6} md={12} className="text-center">
          <div className="circle">
            {<img
              src={heroImage}
              alt="Hero"
              className="img-fluid"
            /> }
          </div>
           
          </Col>

        </Row>
      </Container>
    </section>
  );
}

export default Hero;