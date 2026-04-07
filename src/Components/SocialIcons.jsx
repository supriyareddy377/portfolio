import { Container } from "react-bootstrap";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from "react-icons/fa";
import './styles/SocialIcons.css';

function SocialIcons() {
  return (
    <Container className="p-0 text-center my-4">
      <div className="d-flex  gap-3">

        <a href="#" className="social-icon">
          <FaFacebookF />
        </a>

        <a href="#" className="social-icon">
          <FaTwitter />
        </a>

        <a href="#" className="social-icon">
          <FaLinkedinIn />
        </a>

        <a href="#" className="social-icon">
          <FaInstagram />
        </a>

      </div>
    </Container>
  );
}

export default SocialIcons;