import React, { useEffect, useRef, useState } from 'react';
import {
  FaReact,
  FaNodeJs,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaDatabase,
  FaGitAlt,
  FaPython,
} from 'react-icons/fa';
import { SiMongodb, SiTailwindcss, SiExpress, SiFigma } from 'react-icons/si';

const SkillBar = ({ icon, name, level }) => {
  const [fill, setFill] = useState(0);
  const ref = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setFill(level);
            observer.unobserve(ref.current);
          }
        });
      },
      { threshold: 0.4 }
    );

    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [level]);

  return (
    <div ref={ref}>
      <div className="flex items-center justify-between mb-1">
        <div className="flex items-center gap-2 text-emerald-500">
          {icon}
          <span className="text-gray-900 dark:text-gray-100 font-medium">{name}</span>
        </div>
        <span className="text-gray-700 dark:text-gray-300 text-sm">{fill}%</span>
      </div>
      <div className="w-full h-2 bg-gray-300 dark:bg-gray-700 rounded-full">
        <div
          className="h-2 bg-emerald-500 dark:bg-emerald-400 rounded-full transition-all duration-[2000ms]"
          style={{ width: `${fill}%` }}
        ></div>
      </div>
    </div>
  );
};

const Skills = () => {
  const skills = [
    {
      category: 'Frontend',
      items: [
        { name: 'React', icon: <FaReact />, level: 95 },
        { name: 'HTML5', icon: <FaHtml5 />, level: 95 },
        { name: 'CSS3', icon: <FaCss3Alt />, level: 85 },
        { name: 'JavaScript', icon: <FaJs />, level: 95 },
        { name: 'TailwindCSS', icon: <SiTailwindcss />, level: 90 },
      ],
    },
    {
      category: 'Backend',
      items: [
        { name: 'Node.js', icon: <FaNodeJs />, level: 85 },
        { name: 'Express', icon: <SiExpress />, level: 80 },
        { name: 'MongoDB', icon: <SiMongodb />, level: 75 },
        { name: 'SQL', icon: <FaDatabase />, level: 70 },
      ],
    },
    {
      category: 'Other Tools',
      items: [
        { name: 'Git & GitHub', icon: <FaGitAlt />, level: 80 },
        { name: 'Python', icon: <FaPython />, level: 75 },
        { name: 'Figma', icon: <SiFigma />, level: 70 },
      ],
    },
  ];

  return (
    <section className="w-full bg-gray-50 dark:bg-gray-950 px-6 py-16 flex flex-col items-center">
      <h2 className="font-poppins text-4xl sm:text-5xl font-extrabold text-gray-900 dark:text-gray-100 mb-10 sm:mb-12">
        My Skills
      </h2>

      <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
        {skills.map((category, idx) => (
          <div
            key={idx}
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300"
          >
            <h3 className="font-poppins text-xl sm:text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-6 text-center">
              {category.category}
            </h3>
            <div className="font-roboto flex flex-col gap-4">
              {category.items.map((skill, index) => (
                <SkillBar
                  key={index}
                  icon={skill.icon}
                  name={skill.name}
                  level={skill.level}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
