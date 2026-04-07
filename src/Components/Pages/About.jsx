import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";

import heroImage from '../../assets/images/hero-image.jpg';
import "../Styles/About.css";
import SocialIcons from "../SocialIcons";

function About() {
  return (
     <section className="about-section d-flex align-items-center">
          <Container>
            <Row className="align-items-center">
    
              {/* Left Side Content */}
              <Col lg={4} md={12} className="text-center mx-auto text-lg-start mb-4 mb-lg-0">
               <div className="box">
                           {<img
                             src={heroImage}
                             alt="Hero"
                             className="img-fluid"
                           /> }
                         </div>
                         <div className="sticky-icons text-center ">
                            <SocialIcons />
                         </div>
               </Col>
               <Col lg={8} md={12} className="text-center text-lg-start mb-4  mb-lg-0 p-5">
                <p className="small-text">About Me</p>
            <h1 className=" hero-heading text-white">
              Transforming Ideas into Scalable Frontend Solutions
            </h1>
            <p className="small-text">Senior Frontend Developer</p>
            <p>I am a results-driven Frontend Developer with 6+ years of experience building scalable, high-performance web applications using React.js and modern UI technologies. I specialize in reusable component architecture, API integration, and performance optimization.</p>

<p>Experienced in remote collaboration and deadline-driven environments, I am actively seeking a permanent Work-From-Home opportunity to contribute to impactful, performance-focused products.</p>
              <div className="d-flex mt-4 list-items">
               <Col lg={4} md={12}>
               <ul>
                <li><span><strong className="small-text">Name :</strong></span> Supriya Reddy</li>
                <li><span><strong className="small-text">Experience :</strong></span> 6+ years</li>
               </ul>
                </Col>
               <Col lg={8} md={12}> 
               <ul>
                <li><span><strong className="small-text">location :</strong></span> Andhra Pradesh</li>
                <li><span><strong className="small-text">Email :</strong></span> supriyareddy377@gmail.com</li>
               </ul></Col>
               </div>
                <div className="buttons">
                <button class="join-btn">Download CV</button>
                <a href="tel:8143830676"><button class="join-btn join-btn1">Call Me</button></a>
               </div>
               </Col>
              
               </Row>
               </Container>
               </section>
  );
}

export default About;