import React, { useEffect } from "react";
import {
  FaCode,
  FaLaptopCode,
  FaWordpress,
  FaRobot,
  FaTasks,
  FaDatabase,
  FaArrowRight,
  FaReact,
} from "react-icons/fa";

import AOS from "aos";
import "aos/dist/aos.css";
import "./Service.css";

const services = [
  {
    icon: FaCode,
    title: "Frontend Development",
    description:
      "Creating beautiful, responsive and user-friendly interfaces using HTML, CSS, JavaScript, React.js, Tailwind CSS and Bootstrap.",
    color: "text-orange-400",
    bg: "bg-orange-500/10",
  },
  {
    icon: FaLaptopCode,
    title: "Backend Development",
    description:
      "Building secure, scalable and efficient backend systems using Node.js, Express.js, REST APIs and database technologies.",
    color: "text-blue-400",
    bg: "bg-blue-500/10",
  },
  {
    icon: FaReact,
    title: "MERN Stack Web Development",
    description:
      "Developing full-stack web applications using MongoDB, Express.js, React.js and Node.js with modern architecture and functionality.",
    color: "text-cyan-400",
    bg: "bg-cyan-500/10",
  },
  {
    icon: FaWordpress,
    title: "WordPress Development",
    description:
      "Building professional, responsive and SEO-friendly WordPress websites, business websites, landing pages and customized solutions.",
    color: "text-indigo-400",
    bg: "bg-indigo-500/10",
  },
  {
    icon: FaTasks,
    title: "Virtual Assistant",
    description:
      "Providing reliable virtual assistance including data entry, web research, email management, document formatting and administrative tasks.",
    color: "text-green-400",
    bg: "bg-green-500/10",
  },
  {
    icon: FaRobot,
    title: "AI Automation",
    description:
      "Automating repetitive business workflows using AI-powered tools, smart integrations and automation solutions to improve productivity.",
    color: "text-purple-400",
    bg: "bg-purple-500/10",
  },
];

const Service = () => {
  useEffect(() => {
    AOS.init({
      duration: 900,
      once: true,
      easing: "ease-out-cubic",
    });
  }, []);

  return (
    <section
      id="service"
      className="Service-container pt-20 px-4 md:px-8 lg:px-12"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-14" data-aos="fade-up">
          <p className="text-indigo-500 uppercase tracking-[5px] text-sm font-bold mb-3">
            What I Offer
          </p>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900">
            My <span className="text-indigo-600">Services</span>
          </h2>

          <div className="w-20 h-1 bg-indigo-600 rounded-full mx-auto mt-5"></div>

          <p className="text-slate-500 max-w-2xl mx-auto mt-5 leading-7">
            I provide modern digital solutions to help businesses build their
            online presence, improve productivity and achieve their goals.
          </p>
        </div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <div
                key={service.title}
                data-aos="fade-up"
                data-aos-delay={index * 100}
                className="service-card group"
              >
                {/* Icon */}
                <div className={`service-icon ${service.bg}`}>
                  <Icon
                    className={`text-4xl ${service.color} transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6`}
                  />
                </div>

                {/* Content */}
                <h3 className="text-xl md:text-2xl font-bold text-white mb-4">
                  {service.title}
                </h3>

                <p className="text-slate-400 text-sm md:text-base leading-7">
                  {service.description}
                </p>

                {/* Bottom Decoration */}
                <div className="mt-7 flex items-center gap-2 text-indigo-400 font-semibold text-sm">
                  <span>Professional Solutions</span>
                  <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-2" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Service;
