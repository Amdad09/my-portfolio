import { motion } from 'framer-motion';
import { FaCloudDownloadAlt } from 'react-icons/fa';

const Navbar = () => {
    const links = (
        <>
            <li>
                <a href="#home">Home</a>
            </li>
            <li>
                <a href="#projects">Projects</a>
            </li>
            <li>
                <a href="#about">About Me</a>
            </li>
            <li>
                <a href="#contact">Cotact Me</a>
            </li>
        </>
    );
    return (
        <div id="home" className="sticky top-0 z-30 bg-base-100 shadow-sm">
            <div className="navbar max-w-md md:max-w-4xl lg:max-w-5xl xl:max-w-6xl mx-auto">
                <div className="navbar-start">
                    <div className="dropdown">
                        <div
                            tabIndex={0}
                            role="button"
                            className="btn btn-ghost lg:hidden"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-5 w-5"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                {' '}
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M4 6h16M4 12h8m-8 6h16"
                                />{' '}
                            </svg>
                        </div>
                        <ul
                            tabIndex={0}
                            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
                        >
                            {links}
                        </ul>
                    </div>
                    <motion.div
                        className="text-3xl font-bold bg-gradient-to-r from-sky-500 to-indigo-700 bg-clip-text text-transparent"
                        whileHover={{ scale: 1.1 }}
                    >
                        AH
                    </motion.div>
                    {/* <a className="btn btn-ghost text-xl">Logo</a> */}
                </div>
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal px-1">{links}</ul>
                </div>
                <div className="navbar-end">
                    <a className="btn bg-primary">
                        Resume <FaCloudDownloadAlt />
                    </a>
                </div>
            </div>
        </div>
    );
};

export default Navbar;
