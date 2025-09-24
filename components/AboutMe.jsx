import React from 'react';
import { FaReact, FaNodeJs, FaDatabase, FaHtml5, FaCss3Alt, FaJs, FaFigma } from 'react-icons/fa';
import myPhoto from '../public/new photo.jpg';

const AboutMe = () => {
  const skills = [
    {
      title: 'Frontend Development',
      description: 'React, HTML, CSS, JavaScript',
      icons: [<FaReact key="react" />, <FaHtml5 key="html" />, <FaCss3Alt key="css" />, <FaJs key="js" />],
    },
    {
      title: 'Backend Development',
      description: 'Node.js, Express, MongoDB',
      icons: [<FaNodeJs key="node" />, <FaDatabase key="db" />],
    },
    {
      title: 'UI/UX Design',
      description: 'Figma, Adobe XD, Responsive Design',
      icons: [<FaFigma key="figma" />],
    },
  ];

  return (
    <section className="w-full bg-gray-50 dark:bg-gray-950 px-6 py-16 flex flex-col items-center">
      {/* Section Title */}
      <h2 className=" font-poppins text-4xl sm:text-5xl font-extrabold text-gray-900 dark:text-gray-100 mb-10 sm:mb-12">
        About Me
      </h2>

      {/* Profile Section */}
      <div className="flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-12 max-w-6xl w-full mb-12">
        {/* Profile Photo */}
        <img
          src={myPhoto}
          alt="Ayush Gour"
          className="w-40 h-40 sm:w-48 sm:h-48 md:w-56 md:h-56 rounded-3xl object-cover border-4 border-emerald-500 dark:border-emerald-400 shadow-lg"
        />

        {/* Intro Text */}
        <div className="text-center md:text-left max-w-2xl">
          <h3 className=" font-poppins text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Hi, I'm Ayush!
          </h3>
          <p className=" font-roboto text-gray-700 dark:text-gray-300 mb-4">
            I'm a Full-Stack Developer passionate about creating modern, elegant web applications. I enjoy solving complex problems and turning ideas into reality with code.
          </p>
          <p className=" font-roboto text-gray-700 dark:text-gray-300">
            In my free time, I love learning new technologies, exploring design trends, and improving my skills in both development and design.
          </p>
        </div>
      </div>

      {/* Skills / Cards Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 max-w-6xl w-full">
        {skills.map((skill, index) => (
          <div
            key={index}
            className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 flex flex-col items-center text-center hover:scale-105 transition-transform duration-300"
          >
            <div className="flex gap-3 text-3xl sm:text-4xl text-emerald-500 mb-3 sm:mb-4">
              {skill.icons.map((icon, idx) => (
                <span key={idx}>{icon}</span>
              ))}
            </div>
            <h4 className="font-poppins text-lg sm:text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">{skill.title}</h4>
            <p className="font-roboto text-gray-700 dark:text-gray-300 text-sm sm:text-base">{skill.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default AboutMe;
