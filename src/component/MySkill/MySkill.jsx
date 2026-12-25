import React from "react";
import "./MySkill.css";

import mongo from "../../assets/icon/mon.png";
import htmlLogo from "../../assets/icon/html.png";
import cssLogo from "../../assets/icon/css.png";
import tail from "../../assets/icon/Tail.png";
import boot from "../../assets/icon/boot.png";
import react from "../../assets/icon/react.png";
import js from "../../assets/icon/js.png";
import fire from "../../assets/icon/firebase.png";
import node from "../../assets/icon/node.png";

// Add these icons to your assets/icon folder
import python from "../../assets/icon/python.png";
import java from "../../assets/icon/java.png";
import mysql from "../../assets/icon/mysql.png";
import csharp from "../../assets/icon/csharp.png";

const skills = [
  { name: "HTML5", level: 90, icon: htmlLogo },
  { name: "CSS3", level: 90, icon: cssLogo },
  { name: "Bootstrap", level: 70, icon: boot },
  { name: "Tailwind CSS", level: 90, icon: tail },
  { name: "JavaScript", level: 90, icon: js },
  { name: "React.js", level: 90, icon: react },
  { name: "Node.js", level: 80, icon: node },
  { name: "Express.js", level: 80, icon: node },
  { name: "Firebase", level: 70, icon: fire },
  { name: "MongoDB", level: 80, icon: mongo },
  { name: "Python", level: 75, icon: python },
  { name: "Java", level: 70, icon: java },
  { name: "MySQL", level: 80, icon: mysql },
  { name: "C#", level: 70, icon: csharp },
];

const MySkill = () => {
  return (
    <section id="skill" className="skill-card-container px-4 md:px-8 lg:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-14">
          <p className="text-indigo-500 uppercase tracking-[5px] font-bold text-sm mb-3">
            My Expertise
          </p>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900">
            My <span className="text-indigo-600">Skills</span>
          </h2>

          <div className="w-20 h-1 bg-indigo-600 mx-auto mt-5 rounded-full"></div>

          <p className="text-slate-500 mt-5 max-w-2xl mx-auto leading-7">
            Technologies and tools I use to build modern, responsive, scalable
            and user-friendly web applications.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-7">
          {skills.map((skill, index) => (
            <div
              key={skill.name}
              className="skill-card group"
              style={{ animationDelay: `${index * 80}ms` }}
            >
              {/* Skill Icon */}
              <div className="skill-icon">
                <img
                  src={skill.icon}
                  alt={skill.name}
                  className="w-11 h-11 md:w-14 md:h-14 object-contain transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6"
                />
              </div>

              {/* Skill Details */}
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-center gap-2 mb-3">
                  <h3 className="text-base md:text-lg font-bold text-white">
                    {skill.name}
                  </h3>

                  <span className="text-sm font-bold text-indigo-400">
                    {skill.level}%
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
                  <div
                    className="skill-progress-bar"
                    style={{
                      "--skill-width": `${skill.level}%`,
                    }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MySkill;
