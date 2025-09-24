import React from 'react';
import passwordManagerThumb from '../public/password-manager.png';
import todoListThumb from '../public/todo-list.png';
import portfolioThumb from '../public/portfolio.png';
import { FaExternalLinkAlt, FaGithub } from 'react-icons/fa';

const projects = [
  {
    name: 'Password Manager',
    description:
      'A secure app to store, generate, and manage passwords. Built with React, Node.js & MongoDB.',
    thumbnail: passwordManagerThumb,
    demoLink: 'https://react-password-manager-rosy.vercel.app/',
    githubLink: 'https://github.com/AyushGour-crack-it/React-Password-Manager',
  },
  {
    name: 'To-Do List',
    description:
      'A modern task manager with intuitive UI to create, edit, and track tasks efficiently.',
    thumbnail: todoListThumb,
    demoLink: 'https://todo-app-five-gamma-58.vercel.app/',
    githubLink: 'https://github.com/AyushGour-crack-it/ReactToDo',
  },
  {
    name: 'Portfolio Website',
    description:
      'My personal portfolio showcasing projects, skills, and resume with dark mode support.',
    thumbnail: portfolioThumb,
    demoLink: '#',
    githubLink: '#',
  },
];

const Projects = () => {
  return (
    <section className="w-full bg-gray-50 dark:bg-gray-950 px-6 py-16 flex flex-col items-center">
      <h2 className="font-poppins text-4xl sm:text-5xl font-extrabold text-gray-900 dark:text-gray-100 mb-12">
        My Projects
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-9 max-w-6xl w-full">
        {projects.map((project, idx) => (
          <div
            key={idx}
            className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden transform transition-transform duration-500 hover:scale-105"
          >
            {/* Image with subtle zoom */}
            <div className="overflow-hidden">
              <img
                src={project.thumbnail}
                alt={project.name}
                className="w-full h-48 object-cover transition-transform duration-700 hover:scale-120 "
              />
            </div>

            {/* Content */}
            <div className="p-6 flex flex-col flex-grow">
              <h3 className="font-poppins text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-2 transition-colors duration-300 group-hover:text-emerald-500">
                {project.name}
              </h3>
              <p className="font-roboto text-gray-700 dark:text-gray-300 flex-grow">{project.description}</p>

              {/* Buttons */}
              <div className="mt-4 flex gap-3">
                {project.demoLink && (
                  <a
                    href={project.demoLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-poppins px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg text-sm flex items-center gap-2 transition-all duration-300"
                  >
                    Demo <FaExternalLinkAlt />
                  </a>
                )}
                {project.githubLink && (
                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-poppins px-4 py-2 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-900 dark:text-gray-100 rounded-lg text-sm flex items-center gap-2 transition-all duration-300"
                  >
                    Code <FaGithub />
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
