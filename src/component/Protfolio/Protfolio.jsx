import React, { useEffect } from "react";
import toy from "../../assets/portfolio/toy.png";
import camp from "../../assets/portfolio/summer.png";
import phidesk from "../../assets/portfolio/phidesk.png";
import air from "../../assets/portfolio/air.png";

import {
  FaAngleRight,
  FaGithub,
  FaExternalLinkAlt,
  FaCode,
} from "react-icons/fa";

import AOS from "aos";
import "aos/dist/aos.css";
import "./Portfolio.css";

const projects = [
  {
    image: air,
    title: "Flight Booking Website ",
    category: "Full Stack",
    description:
      "A Full Stack flight booking system where users can Search, buy, update ticket and admin can add, manage, cencel flight & also ticket.",
    features: [
      "Admin control",
      "User Control",
      "Responsive Design",
      "Private Route",
    ],
    technologies: [
      "React.js",
      "Tailwind CSS",
      "Express.js",
      "MongoDB",
      "Firebase",
    ],
    client: "https://github.com/BackDevBin/toy-market-client",
    server: "https://github.com/BackDevBin/toy-market-server",
    live: "https://toy-market-client.web.app/",
  },
  {
    image: phidesk,
    title: "phiDesk",
    category: "Frontend website.",
    description:
      "A modern frontend portfolio website where clients can explore professional portfolios, showcase their work, and hire developers to complete their projects.",
    features: [
      "Unique Design & SEO Optimization",
      "Smooth Animations ",
      "Complete Contact Form",
      "Responsive Design",
    ],
    technologies: ["React.js", "CSS", "Express.js", "Nodemailer"],
    client: "https://github.com/BackDevBin/phiDesk",
    server: "https://github.com/BackDevBin/phiDesk/tree/main/server",
    live: "https://phidesk.com/",
  },
  {
    image: toy,
    title: "The Jangle Toy",
    category: "Full Stack E-commerce",
    description:
      "A full-stack e-commerce platform where users can explore, search, sort, add, update and manage their products with a smooth shopping experience.",
    features: [
      "Single Page Application",
      "User Authentication",
      "MongoDB Database",
      "Product Management",
    ],
    technologies: ["HTML", "Tailwind CSS", "React.js", "Express.js", "MongoDB"],
    client: "https://github.com/BackDevBin/toy-market-client",
    server: "https://github.com/BackDevBin/toy-market-server",
    live: "https://toy-market-client.web.app/",
  },
  {
    image: camp,
    title: "Warriors Camp",
    category: "Educational Management System",
    description:
      "An educational summer camp platform featuring dedicated admin, instructor and student dashboards, class management and secure payment functionality.",
    features: [
      "Secure Payment System",
      "JWT Authentication",
      "Admin & Student Dashboard",
      "Class Management",
    ],
    technologies: ["HTML", "Tailwind CSS", "React.js", "Express.js", "MongoDB"],
    client: "https://github.com/BackDevBin/summer-camp-school-client",
    server: "https://github.com/BackDevBin/summer-camp-school-server",
    live: "https://summer-camp-school-clien-86a64.web.app/",
  },
];

const Protfolio = () => {
  useEffect(() => {
    AOS.init({
      duration: 900,
      once: true,
      easing: "ease-out-cubic",
    });
  }, []);

  return (
    <section
      id="portfolio"
      className="portfolio-section py-20 px-4 md:px-8 lg:px-12"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-14" data-aos="fade-up">
          <p className="text-indigo-500 uppercase tracking-[5px] text-sm font-bold mb-3">
            My Recent Work
          </p>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900">
            My <span className="text-indigo-600">Portfolio</span>
          </h2>

          <div className="w-20 h-1 bg-indigo-600 rounded-full mx-auto mt-5"></div>

          <p className="text-slate-500 max-w-2xl mx-auto mt-5 leading-7">
            Explore some of my recent projects where I combine creativity,
            modern technologies and problem-solving skills to build meaningful
            digital experiences.
          </p>
        </div>

        {/* Project Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-7">
          {projects.map((project, index) => (
            <div
              key={project.title}
              data-aos="fade-up"
              data-aos-delay={index * 150}
              className="portfolio-card group"
            >
              {/* Project Image */}
              <div className="portfolio-image-wrapper">
                <img
                  src={project.image}
                  alt={`${project.title} project preview`}
                  className="portfolio-image"
                />

                <div className="portfolio-image-overlay">
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="preview-btn"
                  >
                    <FaExternalLinkAlt />
                    Live Preview
                  </a>
                </div>

                <div className="project-links">
                  <a
                    href={project.client}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-category"
                  >
                    Client
                  </a>

                  <a
                    href={project.server}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-category"
                  >
                    Server
                  </a>
                </div>
              </div>

              {/* Project Content */}
              <div className="portfolio-content">
                <h3 className="text-xl md:text-2xl font-bold text-white mb-3">
                  {project.title}
                </h3>

                <p className="text-slate-400 text-sm md:text-base leading-7 mb-5">
                  {project.description}
                </p>

                {/* Features */}
                <div className="mb-6">
                  <h4 className="text-indigo-400 font-semibold text-sm mb-3 flex items-center gap-2">
                    <FaCode />
                    Key Features
                  </h4>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {project.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-2 text-slate-400 text-sm"
                      >
                        <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full shrink-0"></span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technologies */}
                <div className="mb-7">
                  <h4 className="text-indigo-400 font-semibold text-sm mb-3">
                    Technologies Used
                  </h4>

                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="technology-badge">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Protfolio;
