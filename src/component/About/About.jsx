import React, { useEffect } from "react";
import pic from "../../assets/pic.png";

import {
  FaFacebook,
  FaGithub,
  FaLinkedin,
  FaMapMarkerAlt,
  FaGraduationCap,
  FaBriefcase,
  FaCode,
  FaDatabase,
  FaServer,
  FaReact,
  FaNodeJs,
  FaLaptopCode,
  FaGlobe,
} from "react-icons/fa";

import AOS from "aos";
import "aos/dist/aos.css";
import "./About.css";

const languages = [
  { name: "Bangla", value: 100 },
  { name: "English", value: 70 },
  { name: "Hindi", value: 50 },
];

const About = () => {
  useEffect(() => {
    AOS.init({
      duration: 900,
      once: true,
      easing: "ease-out-cubic",
    });
  }, []);

  return (
    <section id="about" className="about-section px-4 md:px-8 lg:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-14" data-aos="fade-up">
          <p className="text-indigo-500 uppercase tracking-[5px] text-sm font-bold mb-3">
            Discover My Story
          </p>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900">
            About <span className="text-indigo-600">Me</span>
          </h2>

          <div className="w-20 h-1 bg-indigo-600 rounded-full mx-auto mt-5"></div>

          <p className="text-slate-500 max-w-2xl mx-auto mt-5 leading-7">
            Get to know more about my journey, education, experience and passion
            for building modern web applications.
          </p>
        </div>

        {/* Main About Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
          {/* Left Profile Card */}
          <div data-aos="fade-right" className="about-profile-card">
            {/* Profile Image */}
            <div className="profile-image-wrapper">
              <img src={pic} alt="Tishan Sarker" className="profile-image" />

              <span className="profile-status"></span>
            </div>

            <h3 className="text-2xl font-bold text-white mt-5">
              Tishan Sarker
            </h3>

            <p className="text-indigo-400 font-medium text-sm mt-2">
              Full Stack Developer
            </p>

            <div className="profile-divider"></div>

            {/* Personal Information */}
            <div className="profile-info">
              <div className="profile-info-item">
                <span>Residence</span>
                <strong>Bangladesh</strong>
              </div>

              <div className="profile-info-item">
                <span>City</span>
                <strong>Dhaka</strong>
              </div>

              <div className="profile-info-item">
                <span>Age</span>
                <strong>29</strong>
              </div>
            </div>

            <div className="profile-divider"></div>

            {/* Languages */}
            <div className="w-full text-left">
              <h4 className="text-white font-semibold mb-5">Languages</h4>

              <div className="flex justify-between gap-2">
                {languages.map((language) => (
                  <div key={language.name} className="language-item">
                    <div
                      className="language-circle"
                      style={{
                        "--progress": `${language.value}%`,
                      }}
                    >
                      <span>{language.value}%</span>
                    </div>

                    <p className="text-slate-400 text-xs mt-3">
                      {language.name}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="profile-divider"></div>

            {/* Social Links */}
            <div className="flex justify-center gap-4">
              <a
                href="https://www.facebook.com/tishan.sarker.5/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="social-icon"
              >
                <FaFacebook />
              </a>

              <a
                href="https://www.linkedin.com/in/tishan-sarker-301755185/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="social-icon"
              >
                <FaLinkedin />
              </a>

              <a
                href="https://github.com/BackDevBin"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="social-icon"
              >
                <FaGithub />
              </a>
            </div>
          </div>

          {/* Right Content */}
          <div
            data-aos="fade-left"
            className="lg:col-span-2 about-details-card"
          >
            {/* Introduction */}
            <div className="mb-8">
              <div className="about-heading">
                <span className="about-heading-icon">
                  <FaLaptopCode />
                </span>

                <h3>Who Am I ?</h3>
              </div>

              <p className="text-slate-400 leading-8 text-sm md:text-base">
                Hi, I am{" "}
                <span className="text-indigo-400 font-semibold">
                  Tishan Sarker
                </span>{" "}
                a passionate Full Stack Developer, I specialize in building
                modern web applications and delivering effective digital
                solutions. I enjoy problem-solving, exploring new technologies,
                and continuously improving my skills, with a growing interest in
                Artificial Intelligence (AI).
              </p>
            </div>

            {/* Education */}
            <div className="about-info-box mb-6">
              <div className="about-heading">
                <span className="about-heading-icon">
                  <FaGraduationCap />
                </span>

                <h3>Academic Background</h3>
              </div>

              <p className="text-slate-400 text-sm md:text-base leading-8">
                I completed my BSc in Computer Science and Engineering at
                Bangladesh University of Business & Technology (BUBT), achieving
                a CGPA of 3.36 out of 4.00. My academic journey has strengthened
                my foundation in programming, software development, data
                structures, and problem-solving.
              </p>
            </div>

            {/* Experience */}
            <div className="about-info-box mb-6">
              <div className="about-heading">
                <span className="about-heading-icon">
                  <FaBriefcase />
                </span>

                <h3>Professional Experience</h3>
              </div>

              <p className="text-slate-400 text-sm md:text-base leading-8">
                I have over 5 years of freelance experience working on
                Freelancer.com, serving clients across 20+ countries. My
                experience includes Full Stack Development, data management, and
                delivering various digital solutions.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
