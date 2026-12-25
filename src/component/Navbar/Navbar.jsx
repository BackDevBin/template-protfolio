import React, { useState, useEffect } from "react";
import logo from "../../assets/logo.png";

import { Link } from "react-scroll";
import { FaDownload, FaArrowRight, FaBars, FaTimes } from "react-icons/fa";

import "./Navbar.css";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navItems = [
    { name: "Home", to: "home" },
    { name: "My Skills", to: "skill" },
    { name: "Services", to: "service" },
    { name: "Portfolio", to: "portfolio" },
    { name: "About", to: "about" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const linkProps = {
    spy: true,
    smooth: true,
    offset: -90,
    duration: 500,
    activeClass: "active-nav",
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <header className={`navbar-header ${scrolled ? "navbar-scrolled" : ""}`}>
      <nav className="navbar-container">
        <div className="navbar-content">
          {/* Logo */}
          <div className="navbar-logo">
            <Link
              to="home"
              {...linkProps}
              onClick={closeMenu}
              className="cursor-pointer"
            >
              <img src={logo} alt="Tishan Sarker Logo" />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="desktop-navigation">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                {...linkProps}
                className="nav-link"
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Desktop Buttons */}
          <div className="desktop-actions">
            <a
              href="/Tishan_Sarker_Resume.pdf"
              download="Tishan_Sarker_Resume.pdf"
              className="navbar-cv-btn"
            >
              <FaDownload />
              <span>Download CV</span>
            </a>

            <Link to="contact" {...linkProps} className="navbar-contact-btn">
              Let's Talk
              <FaArrowRight />
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className="navbar-toggle"
            aria-label={
              isOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
          >
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <div
          id="mobile-navigation"
          className={`mobile-menu ${isOpen ? "mobile-menu-open" : ""}`}
          aria-hidden={!isOpen}
          inert={!isOpen}
        >
          <div className="mobile-menu-inner">
            <div className="mobile-navigation-links">
              {navItems.map((item, index) => (
                <Link
                  key={item.to}
                  to={item.to}
                  {...linkProps}
                  onClick={closeMenu}
                  className="mobile-nav-link"
                  style={{
                    transitionDelay: isOpen ? `${index * 50}ms` : "0ms",
                  }}
                >
                  <span>{item.name}</span>
                  <FaArrowRight />
                </Link>
              ))}
            </div>

            {/* Mobile Actions */}
            <div className="mobile-actions">
              <a
                href="/Tishan_Sarker_Resume.pdf"
                download="Tishan_Sarker_Resume.pdf"
                className="mobile-cv-btn"
              >
                <FaDownload />
                Download My CV
              </a>

              <Link
                to="contact"
                {...linkProps}
                onClick={closeMenu}
                className="mobile-contact-btn"
              >
                Let's Talk
                <FaArrowRight />
              </Link>
            </div>

            {/* Footer */}
            <div className="mobile-menu-footer">
              <p>Let's build something amazing together.</p>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
