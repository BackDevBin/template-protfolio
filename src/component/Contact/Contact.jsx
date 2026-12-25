import React, { useEffect } from "react";
import { FaPaperPlane } from "react-icons/fa";

import AOS from "aos";
import "aos/dist/aos.css";
import "./Contact.css";

const Contact = () => {
  useEffect(() => {
    AOS.init({
      duration: 900,
      once: true,
      easing: "ease-out-cubic",
    });
  }, []);

  return (
    <section
      id="contact"
      className="contact-section py-20 px-4 md:px-8 lg:px-12"
    >
      <div className="max-w-7xl mx-auto">
        <div className="contact-layout">
          {/* Left Heading */}
          <div className="contact-heading" data-aos="fade-right">
            <span className="contact-small-label">HAVE A PROJECT?</span>

            <h3>
              Let's Work
              <span> Together</span>
            </h3>

            <p>
              Tell me a little about your project. I'll get back to you as soon
              as possible.
            </p>

            <div className="contact-heading-line"></div>
          </div>

          {/* Right Contact Form */}
          <div className="contact-form-card" data-aos="fade-left">
            <form
              action="https://formspree.io/f/xbjvjlyy"
              method="POST"
              className="contact-form"
            >
              {/* Name and Email */}
              <div className="contact-input-row">
                <div className="form-group">
                  <label htmlFor="contact-name">Your Name</label>

                  <input
                    id="contact-name"
                    type="text"
                    name="Name"
                    placeholder="Enter your name"
                    autoComplete="name"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="contact-email">Your Email</label>

                  <input
                    id="contact-email"
                    type="email"
                    name="Email"
                    placeholder="Enter your email"
                    autoComplete="email"
                    required
                  />
                </div>
              </div>

              {/* Subject */}
              <div className="form-group">
                <label htmlFor="contact-subject">Subject</label>

                <input
                  id="contact-subject"
                  type="text"
                  name="Subject"
                  placeholder="What is this about?"
                />
              </div>

              {/* Message */}
              <div className="form-group">
                <label htmlFor="contact-message">Your Message</label>

                <textarea
                  id="contact-message"
                  name="Message"
                  rows={6}
                  placeholder="Tell me about your project..."
                  required
                />
              </div>

              {/* Submit */}
              <button type="submit" className="contact-submit-btn">
                <span>Send Message</span>
                <FaPaperPlane />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
