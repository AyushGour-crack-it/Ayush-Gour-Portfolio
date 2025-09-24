import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { IoIosSend } from "react-icons/io";
const Contact = () => {
  const [status, setStatus] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const data = new FormData(form);

    try {
      const response = await fetch('https://formspree.io/f/mdkwndql', {
        method: 'POST',
        body: data,
        headers: {
          Accept: 'application/json',
        },
      });

      if (response.ok) {
        setStatus('SUCCESS');
        form.reset();
      } else {
        setStatus('ERROR');
      }
    } catch (err) {
      setStatus('ERROR');
    }
  };

  return (
    <section className="w-full bg-gray-50 dark:bg-gray-950 px-6 py-16 flex flex-col items-center">
      <h2 className="font-poppins text-4xl sm:text-5xl font-extrabold text-gray-900 dark:text-gray-100 mb-12">
        Connect with Me
      </h2>

      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="w-full max-w-3xl mx-auto bg-white dark:bg-gray-800 p-8 rounded-xl shadow-md grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        {/* Left column */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="flex flex-col gap-4"
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
            className="p-2 font-roboto sm:p-3 rounded-lg border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:bg-gray-700 dark:text-gray-100 transition-all duration-300"
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
            className="p-2 font-roboto sm:p-3 rounded-lg border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:bg-gray-700 dark:text-gray-100 transition-all duration-300"
          />
        </motion.div>

        {/* Right column */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="flex flex-col gap-4"
        >
          <input
            type="text"
            name="subject"
            placeholder="Subject (optional)"
            className="p-2 font-roboto sm:p-3 rounded-lg border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:bg-gray-700 dark:text-gray-100 transition-all duration-300"
          />
          <textarea
            name="message"
            placeholder="Your Message"
            required
            className="p-3 font-roboto rounded-lg border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:bg-gray-700 dark:text-gray-100 resize-none h-32 transition-all duration-300"
          ></textarea>
          <motion.button
            type="submit"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="font-poppins flex justify-center items-center gap-2 px-6 py-3 sm:py-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg font-semibold transition-all duration-300 self-start cursor-pointer"
          >
            Send Message
            <IoIosSend />
          </motion.button>
          {/* Status messages */}
          {status === 'SUCCESS' && (
            <p className="mt-2 text-green-500 font-medium">Thanks! Your message has been sent.</p>
          )}
          {status === 'ERROR' && (
            <p className="mt-2 text-red-500 font-medium">
              Oops! There was an error. Please try again.
            </p>
          )}
        </motion.div>
      </motion.form>
    </section>
  );
};

export default Contact;
