import { FaArrowRightLong } from "react-icons/fa6";
import { motion } from 'framer-motion';
import {
    FaFacebook,
    FaLinkedin,
    FaWhatsapp,
} from 'react-icons/fa';
const Banner = () => {
    const socialLinks = [
        {
            name: 'Facebook',
            href: 'https://www.facebook.com/profile.php?id=61568433706163',
            icon: <FaFacebook />,
            ariaLabel: 'Visit Amdadul Haque’s Facebook profile',
        },
        {
            name: 'LinkedIn',
            href: 'https://www.linkedin.com/in/amdadul-haque-ah',
            icon: <FaLinkedin />,
            ariaLabel: 'Visit Amdadul Haque’s LinkedIn profile',
        },
        {
            name: 'WhatsApp',
            href: 'https://wa.me/8801321079431?text=I%20am%20from%20your%20website',
            icon: <FaWhatsapp />,
            ariaLabel: 'Contact Amdadul Haque via WhatsApp',
        },
    ];
    return (
        <div className="relative bg-gradient-to-l from-sky-500 via-blue-600 to-indigo-700">
            {/* Background with gradient */}
            <div className="max-w-md md:max-w-4xl lg:max-w-5xl xl:max-w-6xl mx-auto hero ">

                {/* Content */}
                <div className="hero-content p-1 flex-col lg:flex-row-reverse relative z-10 text-white">
                    {/* Image */}
                    <img
                        src="https://i.ibb.co.com/vvxXLgQv/1662575763646.jpg"
                        alt="Profile"
                        className="max-w-sm rounded-lg shadow-2xl border-4 border-white/20"
                    />

                    {/* Text Section */}
                    <div className=" py-8 text-center md:text-left">
                        {/* Greeting */}
                        <motion.span
                            className="inline-block bg-gradient-to-r from-sky-500 to-indigo-700 text-white font-bold px-3 py-1 rounded-md mb-2"
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5 }}
                        >
                            Hi There!
                        </motion.span>

                        {/* Heading with Logo */}
                        <div className="justify-center md:justify-start gap-3 mb-4">
                            <motion.div
                                className="text-4xl font-bold bg-gradient-to-r from-sky-500 to-indigo-700 bg-clip-text text-transparent"
                                whileHover={{ scale: 1.1 }}
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.5 }}
                            >
                                I am
                            </motion.div>
                            <motion.h3
                                className="text-3xl font-bold text-white"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5 }}
                            >
                                Amdadul Haque <br /> a Frontend Developer
                            </motion.h3>
                        </div>

                        {/* Description */}
                        <motion.p
                            className="text-lg text-gray-300 leading-relaxed max-w-md mx-auto md:mx-0 mb-6"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                        >
                            Crafting responsive, user-friendly web apps with
                            React, Tailwind CSS, and modern JavaScript.
                        </motion.p>

                        {/* CTA Button */}
                        <motion.button
                            className="bg-blue-600 text-white py-2 px-4 rounded-lg shadow-lg hover:bg-blue-700 transition-colors duration-300 flex items-center gap-2 mx-auto md:mx-0"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.4 }}
                            aria-label="Hire Amdadul Haque"
                        >
                            Hire Me
                            <FaArrowRightLong className="text-lg" />
                        </motion.button>

                        {/* Social Links */}
                        <ul className="flex gap-4 mt-4 justify-center md:justify-start">
                            {socialLinks.map((link) => (
                                <li key={link.name}>
                                    <motion.a
                                        href={link.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-gray-300 hover:text-white text-2xl transition-colors duration-300"
                                        aria-label={link.ariaLabel}
                                        whileHover={{ scale: 1.2, rotate: 5 }}
                                        whileTap={{ scale: 0.9 }}
                                    >
                                        {link.icon}
                                    </motion.a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Banner;
