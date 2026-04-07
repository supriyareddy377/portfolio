import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { FaPhoneAlt, FaEnvelope, FaLinkedinIn, FaGithub } from "react-icons/fa";
import "./Styles/Contact.css";

function Contact() {
  return (
    <section className="modern-contact d-flex align-items-center">
      <Container>
        <div className="text-center mb-5">
          <h2 className="modern-heading">Let's Work Together</h2>
          <p className="modern-subtext">
            Open to Remote Frontend Roles & High-Impact Projects
          </p>
        </div>

        <Row className="g-4">

          <Col md={6} lg={3}>
            <div className="contact-box">
              <FaPhoneAlt className="box-icon" />
              <h5>Call Me</h5>
              <p>+91 81438 30676</p>
            </div>
          </Col>

          <Col md={6} lg={3}>
            <div className="contact-box">
              <FaEnvelope className="box-icon" />
              <h5>Email</h5>
              <p>supriya@email.com</p>
            </div>
          </Col>

          <Col md={6} lg={3}>
            <div className="contact-box">
              <FaLinkedinIn className="box-icon" />
              <h5>LinkedIn</h5>
              <p>linkedin.com/in/supriya</p>
            </div>
          </Col>

          <Col md={6} lg={3}>
            <div className="contact-box">
              <FaGithub className="box-icon" />
              <h5>GitHub</h5>
              <p>github.com/supriya</p>
            </div>
          </Col>

        </Row>
      </Container>
    </section>
  );
}

export default Contact;