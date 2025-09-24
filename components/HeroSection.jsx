import React from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { MdOutlineFileDownload } from "react-icons/md";
import myPhoto from "../public/new photo.jpg"; // ✅ move images inside /src/assets
import resumePDF from "../public/AyushGour_resume.pdf"; // ✅ same here

const Hero = () => {
  return (
    <section className="relative w-full h-screen bg-gradient-to-br from-emerald-400 via-emerald-300 to-teal-200 dark:from-gray-900 dark:via-gray-800 dark:to-gray-950 flex flex-col justify-center items-center text-center px-6 overflow-hidden">
      
      {/* Photo + Name */}
      <div className="flex flex-col items-center gap-3 mb-6 animate-fadeIn">
        <img
          src={myPhoto}
          alt="Ayush Gour"
          className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover border-4 border-emerald-500 dark:border-emerald-400 shadow-lg"
        />
        <h1 className="font-logo2 text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-gray-900 dark:text-gray-100 font-extrabold">
          Ayush Gour
        </h1>
      </div>

      {/* Tagline */}
      <p className=" font-roboto text-lg sm:text-xl md:text-2xl text-gray-700 dark:text-gray-300 mb-10 max-w-2xl animate-fadeIn delay-200">
        A professional <span className=" font-poppins text-emerald-600 dark:text-emerald-400 font-semibold">Full-Stack Developer</span> building modern and elegant web experiences.
      </p>

      {/* Call-to-action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 mb-8 animate-fadeIn delay-300">
        <a
          href="#contact"
          className="font-poppins px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold rounded-full shadow-lg hover:scale-105 transition-transform duration-300"
        >
          Contact Me
        </a>
        <a
          href={resumePDF}
          download="AyushGour_Resume.pdf"
          className="font-poppins flex justify-center items-center gap-2 px-6 py-3 bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-gray-100 font-semibold rounded-full shadow-lg hover:scale-105 hover:bg-gray-300 dark:hover:bg-gray-600 transition-all duration-300"
        >
          Download Resume <MdOutlineFileDownload />
        </a>
      </div>

      {/* Social Icons */}
      <div className="flex gap-6 mb-12">
        <a
          href="https://github.com/AyushGour-crack-it"
          target="_blank"
          rel="noopener noreferrer"
          className="p-3 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100 text-2xl hover:bg-emerald-500 hover:text-white dark:hover:bg-emerald-400 transition-all duration-300 animate-pulse"
        >
          <FaGithub />
        </a>
        <a
          href="https://www.linkedin.com/in/ayush-gour-7654a1278/"
          target="_blank"
          rel="noopener noreferrer"
          className="p-3 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100 text-2xl hover:bg-emerald-500 hover:text-white dark:hover:bg-emerald-400 transition-all duration-300 animate-pulse"
        >
          <FaLinkedin />
        </a>
      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-6 animate-bounce">
        <span className="text-gray-700 dark:text-gray-300 text-4xl">⌄</span>
      </div>
    </section>
  );
};

export default Hero;