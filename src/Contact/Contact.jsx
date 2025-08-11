import React from 'react';

const Contact = () => {
  return (
      <section id="contact" className="min-h-scree py-16 px-6">
          <h2 className="text-4xl font-bold mb-8 text-center">Contact Me</h2>

          <div className="max-w-md md:max-w-4xl lg:max-w-5xl xl:max-w-6xl mx-auto grid gap-12 md:grid-cols-2">
              {/* Contact Info */}
              <div className="space-y-6">
                  <h3 className="text-2xl font-semibold ">Get in Touch</h3>
                  <p className="">
                      I’m currently open for projects, collaborations or just a
                      friendly chat.
                  </p>

                  <div className="space-y-4 ">
                      <p>
                          <strong>Email:</strong>{' '}
                          <a
                              href="mailto:amdadulhaque601671@gmail.com"
                              className="text-blue-600 hover:underline"
                          >
                              amdadulhaque601671@gmail.com
                          </a>
                      </p>
                      <p>
                          <strong>Phone:</strong>{' '}
                          <a
                              href="tel:+8801321079431"
                              className="text-blue-600 hover:underline"
                          >
                              +880 13210 79431
                          </a>
                      </p>
                      <p>
                          <strong>Location:</strong> Dhaka, Bangladesh
                      </p>
                  </div>

                  <div className="flex space-x-4 mt-6 text-gray-700">
                      {/* Social Icons (example with FontAwesome or react-icons) */}
                      <a
                          href="https://linkedin.com/in/yourprofile"
                          target="_blank"
                          rel="noreferrer"
                          className="text-blue-700 hover:text-blue-900 text-2xl"
                      >
                          <i className="fab fa-linkedin"></i>
                      </a>
                      <a
                          href="https://github.com/yourusername"
                          target="_blank"
                          rel="noreferrer"
                          className=" hover:text-black text-2xl"
                      >
                          <i className="fab fa-github"></i>
                      </a>
                      <a
                          href="https://twitter.com/yourhandle"
                          target="_blank"
                          rel="noreferrer"
                          className="text-blue-400 hover:text-blue-600 text-2xl"
                      >
                          <i className="fab fa-twitter"></i>
                      </a>
                  </div>
              </div>

              {/* Contact Form */}
              <form
                  className="bg-white text-gray-800 p-8 rounded-lg shadow-lg"
                  onSubmit={(e) => e.preventDefault()}
              >
                  <div className="mb-4">
                      <label
                          htmlFor="name"
                          className="block mb-2 font-semibold "
                      >
                          Name
                      </label>
                      <input
                          type="text"
                          id="name"
                          name="name"
                          required
                          className="w-full border bo rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                  </div>

                  <div className="mb-4">
                      <label
                          htmlFor="email"
                          className="block mb-2 font-semibold "
                      >
                          Email
                      </label>
                      <input
                          type="email"
                          id="email"
                          name="email"
                          required
                          className="w-full border bo rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                  </div>

                  <div className="mb-4">
                      <label
                          htmlFor="subject"
                          className="block mb-2 font-semibold "
                      >
                          Subject
                      </label>
                      <input
                          type="text"
                          id="subject"
                          name="subject"
                          className="w-full border bo rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                  </div>

                  <div className="mb-4">
                      <label
                          htmlFor="message"
                          className="block mb-2 font-semibold "
                      >
                          Message
                      </label>
                      <textarea
                          id="message"
                          name="message"
                          rows="4"
                          required
                          className="w-full border bo rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      ></textarea>
                  </div>

                  <button
                      type="submit"
                      className="bg-blue-600 text-white py-3 rounded w-full hover:bg-blue-700 transition"
                  >
                      Send Message
                  </button>
              </form>
          </div>
      </section>
  );
};

export default Contact;