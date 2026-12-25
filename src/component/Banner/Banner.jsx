import React, { useEffect } from "react";
import banner from "../../assets/banner.jpeg";

import { Link } from "react-scroll";

import { FaArrowRight, FaDownload, FaCode } from "react-icons/fa";

import { TypeAnimation } from "react-type-animation";

import AOS from "aos";
import "aos/dist/aos.css";

import "./Banner.css";

const Banner = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: "ease-out-cubic",
    });
  }, []);

  return (
    <section className="hero-section" id="home">
      <div
        className="hero-container"
        style={{
          backgroundImage: `url(${banner})`,
        }}
      >
        <div className="hero-content">
          {/* Intro */}
          <div className="hero-tag" data-aos="fade-right">
            <span className="hero-tag-line"></span>
            WELCOME TO MY PORTFOLIO
          </div>

          {/* Heading */}
          <h1 className="hero-title" data-aos="fade-up" data-aos-delay="150">
            Hello, I'm
            <span className="hero-name">
              Tishan Sarker<span className="name-dot">.</span>
            </span>
          </h1>

          {/* Profession Animation */}
          <div className="hero-role" data-aos="fade-up" data-aos-delay="250">
            <span className="hero-role-icon">
              <FaCode />
            </span>

            <h2 className="hero-role-text">
              <TypeAnimation
                sequence={[
                  "Full Stack Developer",
                  1500,
                  "Frontend Developer",
                  1500,
                  "Backend Developer",
                  1500,
                  "React Developer",
                  1500,
                  "MERN Stack Developer",
                  1500,
                ]}
                speed={50}
                deletionSpeed={60}
                repeat={Infinity}
              />
            </h2>
          </div>

          {/* Description */}
          <p
            className="hero-description"
            data-aos="fade-up"
            data-aos-delay="350"
          >
            I'm a passionate Full Stack Developer building modern, responsive,
            and scalable web applications with clean code and seamless user
            experiences.I enjoy turning ideas into impactful digital products
            through creativity and problem-solving.
          </p>

          {/* Buttons */}
          <div className="hero-buttons" data-aos="fade-up" data-aos-delay="450">
            <Link
              to="portfolio"
              spy={true}
              smooth={true}
              offset={-80}
              duration={500}
              className="hero-primary-btn"
            >
              View My Work
              <FaArrowRight />
            </Link>

            <a
              href="/Tishan_Sarker_Resume.pdf"
              download="Tishan_Sarker_Resume.pdf"
              className="hero-secondary-btn"
            >
              <FaDownload />
              Download CV
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;
