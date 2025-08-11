import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { Link as ScrollLink } from 'react-scroll';

const Footer = () => {
    const socialLinks = [
        {
            name: 'GitHub',
            href: 'https://github.com/Amdad09',
            icon: <FaGithub />,
            ariaLabel: 'Visit Amdadul Haque’s GitHub profile',
        },
        {
            name: 'LinkedIn',
            href: 'https://linkedin.com/in/Amdad09',
            icon: <FaLinkedin />,
            ariaLabel: 'Visit Amdadul Haque’s LinkedIn profile',
        },
        {
            name: 'Twitter',
            href: 'https://twitter.com/Amdad09',
            icon: <FaTwitter />,
            ariaLabel: 'Visit Amdadul Haque’s Twitter profile',
        },
    ];

    const navLinks = [
        { name: 'About', to: 'about' },
        { name: 'Projects', to: 'projects' },
        { name: 'Contact', to: 'contact' },
    ];

    return (
        <footer className="bg-gradient-to-l from-sky-500 via-blue-600 to-indigo-700 text-white py-8">
            <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
                {/* Left: Logo and Tagline */}
                <motion.div
                    className="mb-6 md:mb-0 text-center md:text-left flex items-center gap-2"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    {/* Monogram Logo (SVG or Image) */}
                    <motion.div
                        className="text-3xl font-bold bg-gradient-to-r from-sky-500 to-indigo-700 bg-clip-text text-transparent"
                        whileHover={{ scale: 1.1 }}
                    >
                        AH
                    </motion.div>
                    <div>
                        <h3 className="text-xl font-bold tracking-wide">
                            Amdadul Haque
                        </h3>
                        <p className="text-sm text-gray-200">
                            Building Modern Web Solutions
                        </p>
                    </div>
                </motion.div>

                {/* Center: Navigation Links */}
                <nav className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-6 mb-6 md:mb-0">
                    {navLinks.map((link) => (
                        <ScrollLink
                            key={link.name}
                            to={link.to}
                            smooth={true}
                            duration={500}
                            className="text-gray-200 hover:text-white cursor-pointer transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-white rounded"
                            aria-label={`Go to ${link.name} section`}
                        >
                            {link.name}
                        </ScrollLink>
                    ))}
                </nav>

                {/* Right: Social Icons */}
                <div className="flex space-x-6 text-2xl">
                    {socialLinks.map((link) => (
                        <motion.a
                            key={link.name}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-gray-200 hover:text-white focus:outline-none focus:ring-2 focus:ring-white rounded"
                            aria-label={link.ariaLabel}
                            whileHover={{ scale: 1.2, rotate: 5 }}
                            whileTap={{ scale: 0.9 }}
                        >
                            {link.icon}
                        </motion.a>
                    ))}
                </div>
            </div>

            {/* Bottom: Copyright */}
            <motion.div
                className="text-center mt-8 text-sm text-gray-300 border-t border-gray-500/50 pt-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
            >
                © {new Date().getFullYear()} Amdadul Haque. All rights reserved.
            </motion.div>
        </footer>
    );
};

export default Footer;
