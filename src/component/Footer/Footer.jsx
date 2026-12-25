import React from "react";

import {
  FaFacebook,
  FaGithub,
  FaLinkedin,
  FaArrowUp,
  FaHeart,
} from "react-icons/fa";

import "./Footer.css";
import logo from "../../assets/logo.png";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="footer-section">
      <div className="footer-container">
        {/* Top Footer */}
        <div className="footer-top">
          {/* Brand */}
          <div className="footer-brand">
            <img src={logo} alt="Tishan Sarker Logo" />

            <p>
              Building modern, responsive and meaningful digital experiences
              with passion and creativity.
            </p>

            <div className="footer-socials">
              <a
                href="https://www.facebook.com/tishan.sarker.5/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
              >
                <FaFacebook />
              </a>

              <a
                href="https://www.linkedin.com/in/tishan-sarker-301755185/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <FaLinkedin />
              </a>

              <a
                href="https://github.com/BackDevBin"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <FaGithub />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-links">
            <h3>Quick Links</h3>

            <a href="#home">Home</a>
            <a href="#about">About Me</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </div>

          {/* Contact */}
          <div className="footer-contact">
            <h3>Get In Touch</h3>

            <a href="mailto:tishansarker873@gmail.com">
              tishansarker873@gmail.com
            </a>

            <a href="tel:+8801960025210">+8801960025210</a>

            <p>Dhaka, Bangladesh</p>

            <a href="#contact" className="footer-contact-btn">
              Let's Talk <span>↗</span>
            </a>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <p>© {currentYear} Tishan Sarker. All rights reserved.</p>

          <button
            className="footer-back-top"
            onClick={scrollToTop}
            aria-label="Back to top"
          >
            <FaArrowUp />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
