import { motion } from 'framer-motion';
import { useState } from 'react';

const Projects = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedProject, setSelectedProject] = useState(null);
    const [activeImageIndex, setActiveImageIndex] = useState(0); // Track active image

    const openModal = (project) => {
        setSelectedProject(project);
        setActiveImageIndex(0); // Reset to first image
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setSelectedProject(null);
        setActiveImageIndex(0);
    };

    const handlePrevImage = () => {
        setActiveImageIndex((prev) =>
            prev === 0 ? selectedProject.images.length - 1 : prev - 1,
        );
    };

    const handleNextImage = () => {
        setActiveImageIndex((prev) =>
            prev === selectedProject.images.length - 1 ? 0 : prev + 1,
        );
    };

    const projects = [
        {
            id: 1,
            name: 'TazaBazar 360 - Daily Price Tracker for Local Markets',
            description: `A dynamic platform to track daily local market prices of essential items,
      compare prices across markets, and enable vendors to update prices. 
      Features include user roles (Admin, Vendor, User), JWT authentication, 
      price trends visualization, watchlist, product purchase via Stripe, and advertisement management.`,
            techStack: [
                'React',
                'Tailwind CSS',
                'Framer Motion',
                'Node.js',
                'Express',
                'MongoDB',
                'Firebase Authentication',
                'JWT',
                'Stripe Payment',
                'React-Toastify',
                'Recharts',
            ],
            liveLink: 'https://tazabazara-360.web.app/',
            clientRepo: 'https://github.com/Amdad09/tazabazar-client',
            serverRepo: 'https://github.com/Amdad09/tazabazar-server',
            features: [
                'Role-based authentication with Admin, Vendor, and User dashboards',
                'Daily product price updates by vendors',
                'Real-time price comparison with charts',
                'Watchlist for users with add/remove functionality',
                'Stripe payment integration for purchases',
                'Advertisement management by vendors and approval by admin',
                'Responsive UI with smooth animations via Framer Motion',
                'Secure environment variables and JWT token handling',
            ],
            images: [
                'https://i.ibb.co.com/d4F8Chf6/assignment-12-1.png',
                'https://i.ibb.co.com/PzQzPkWs/assignment-12-3.png',
            ],
            tags: ['React', 'Node.js', 'MongoDB', 'Firebase', 'Stripe'],
        },
        {
            id: 2,
            name: 'Virtual Bookshelf',
            description:
                'A web app to track, review, and upvote books with user authentication and progress tracking.',
            techStack: [
                'React',
                'Tailwind CSS',
                'Framer Motion',
                'Node.js',
                'Express',
                'MongoDB',
                'Firebase Auth',
            ],
            liveLink: 'https://virtual-bookshelf-f0867.web.app/',
            clientRepo: 'https://github.com/Amdad09/virtual-book-client-',
            serverRepo: 'https://github.com/Amdad09/virtual-book-server',
            features: [
                'Add, update, and track books reading status',
                'User reviews and upvotes',
                'Personalized profile and dashboard',
                'Responsive design and animations',
            ],
            images: [
                'https://i.ibb.co.com/KjWDytCf/assignment-11-1.png',
                'https://i.ibb.co.com/Gv47WvqK/assignment-11-4.png',
            ],
            tags: ['React', 'Node.js', 'MongoDB', 'Firebase'],
        },

        {
            id: 3,
            name: 'Roommate Finder Website',
            description: `A platform to help individuals find compatible roommates based on location, budget, lifestyle, and interests.
    Users can create profiles, browse listings, add/update/delete roommate posts, and connect via chat.
    Features include like functionality with restrictions, protected routes, dark/light theme toggle, and animation integrations.`,
            techStack: [
                'React',
                'Tailwind CSS',
                'Firebase Authentication',
                'Node.js',
                'Express',
                'MongoDB',
                'JWT Authentication',
                'Lottie React',
                'React-simple-typewriter',
                'React Awesome Reveal',
                'React-tooltip',
            ],
            liveLink: 'https://roommate-finder-651b2.web.app/',
            clientRepo:
                'https://github.com/Programming-Hero-Web-Course4/b11a10-client-side-Amdad09',
            serverRepo:
                'https://github.com/Programming-Hero-Web-Course4/b11a10-server-side-Amdad09',
            features: [
                'User registration and login with email/password and Google OAuth',
                'Role-based protected routes (Add to Find Roommate, My Listings, Details)',
                'CRUD operations for roommate listings with real-time updates',
                'Like button functionality with restrictions (cannot like own posts)',
                'Contact info revealed only after liking a post',
                'Dark/Light theme toggle on home page',
                'Animations using Lottie React, React-simple-typewriter, React Awesome Reveal',
                'Loading spinner and 404 error page',
                'Responsive design for mobile, tablet, and desktop',
            ],
            images: [
                'https://i.ibb.co.com/QvGgRpby/assignment-10-1.png',
                'https://i.ibb.co.com/5XwD6syc/assignment-10-2.png',
            ],
            tags: [
                'React',
                'Firebase',
                'Node.js',
                'MongoDB',
                'JWT',
                'Tailwind CSS',
            ],
        },
    ];

    return (
        <div className="py-8 bg-gradient-to-l from-sky-500 via-blue-600 to-indigo-700">
            <section
                id="projects"
                className="max-w-md md:max-w-4xl lg:max-w-5xl xl:max-w-6xl mx-auto"
            >
                <h2 className="text-4xl font-extrabold mb-10 text-center text-white drop-shadow-lg">
                    My Projects
                </h2>
                <div className="grid gap-8 md:grid-cols-1 lg:grid-cols-2">
                    {projects.map((project) => (
                        <motion.div
                            key={project.id}
                            className="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col hover:shadow-xl transition-shadow duration-300 cursor-pointer"
                            whileHover={{ scale: 1.03 }}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                            viewport={{ once: true }}
                            onClick={() => openModal(project)}
                        >
                            <div className="relative">
                                <img
                                    src={
                                        project.images[0] ||
                                        'https://via.placeholder.com/400'
                                    }
                                    alt={project.name}
                                    className="h-48 w-full object-cover"
                                    loading="lazy"
                                    onError={(e) =>
                                        (e.target.src =
                                            'https://via.placeholder.com/400')
                                    }
                                />
                                <div className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-40 transition-opacity duration-300 flex items-center justify-center opacity-0 hover:opacity-100">
                                    <span className="text-white font-semibold">
                                        View Details
                                    </span>
                                </div>
                            </div>
                            <div className="p-5 flex flex-col flex-grow">
                                <h3 className="text-xl font-bold mb-2 text-gray-900">
                                    {project.name}
                                </h3>
                                <p className="text-gray-700 flex-grow mb-4 line-clamp-3">
                                    {project.description}
                                </p>
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {project.techStack
                                        .slice(0, 3)
                                        .map((tech) => (
                                            <span
                                                key={tech}
                                                className="bg-blue-100 text-blue-800 text-xs font-semibold px-2 py-1 rounded"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Modal */}
                {isModalOpen && selectedProject && (
                    <motion.div
                        className="fixed inset-0 bg-gray-900 bg-opacity-75 flex justify-center items-center p-4 z-50"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                    >
                        <motion.div
                            className="bg-white rounded-lg p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto relative"
                            initial={{ scale: 0.8 }}
                            animate={{ scale: 1 }}
                            exit={{ scale: 0.8 }}
                        >
                            <button
                                onClick={closeModal}
                                className="absolute top-4 right-4 text-gray-500 hover:text-gray-900 text-2xl"
                                aria-label="Close modal"
                            >
                                &times;
                            </button>
                            <h3 className="text-3xl text-blue-500 font-bold mb-4">
                                {selectedProject.name}
                            </h3>
                            <div className="flex flex-col md:flex-row gap-8">
                                {/* Image Section */}
                                <div className="md:w-1/2">
                                    {selectedProject.images.length > 0 ? (
                                        <motion.img
                                            src={
                                                selectedProject.images[
                                                    activeImageIndex
                                                ] ||
                                                'https://via.placeholder.com/400'
                                            }
                                            alt={`${selectedProject.name}-${activeImageIndex}`}
                                            className="w-full h-64 object-cover rounded-lg shadow-md mb-4"
                                            key={activeImageIndex}
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            transition={{ duration: 0.3 }}
                                            loading="lazy"
                                            onError={(e) =>
                                                (e.target.src =
                                                    'https://via.placeholder.com/400')
                                            }
                                        />
                                    ) : (
                                        <div className="w-full h-64 bg-gray-200 rounded-lg flex items-center justify-center">
                                            <span className="text-gray-500">
                                                No images available
                                            </span>
                                        </div>
                                    )}
                                    {/* Image Carousel */}
                                    {selectedProject.images.length > 1 && (
                                        <div className="flex items-center gap-2">
                                            <button
                                                onClick={handlePrevImage}
                                                className="bg-gray-800 text-white px-2 py-1 rounded hover:bg-gray-900"
                                                aria-label="Previous image"
                                            >
                                                Prev
                                            </button>
                                            <div className="flex gap-2 overflow-x-auto">
                                                {selectedProject.images.map(
                                                    (img, index) => (
                                                        <img
                                                            key={index}
                                                            src={img}
                                                            alt={`${
                                                                selectedProject.name
                                                            } thumbnail ${
                                                                index + 1
                                                            }`}
                                                            className={`w-20 h-20 object-cover rounded cursor-pointer transition-opacity ${
                                                                activeImageIndex ===
                                                                index
                                                                    ? 'opacity-100 border-2 border-blue-500'
                                                                    : 'opacity-60 hover:opacity-80'
                                                            }`}
                                                            onClick={() =>
                                                                setActiveImageIndex(
                                                                    index,
                                                                )
                                                            }
                                                            loading="lazy"
                                                            onError={(e) =>
                                                                (e.target.src =
                                                                    'https://via.placeholder.com/80')
                                                            }
                                                            aria-label={`View image ${
                                                                index + 1
                                                            } of ${
                                                                selectedProject.name
                                                            }`}
                                                        />
                                                    ),
                                                )}
                                            </div>
                                            <button
                                                onClick={handleNextImage}
                                                className="bg-gray-800 text-white px-2 py-1 rounded hover:bg-gray-900"
                                                aria-label="Next image"
                                            >
                                                Next
                                            </button>
                                        </div>
                                    )}
                                </div>
                                {/* Content Section */}
                                <div className="md:w-1/2">
                                    <p className="text-gray-700 mb-4">
                                        {selectedProject.description}
                                    </p>
                                    <h4 className="text-xl text-blue-500 font-semibold mb-2">
                                        Key Features
                                    </h4>
                                    <ul className="list-disc list-inside text-gray-600 mb-4">
                                        {selectedProject.features.map(
                                            (feature, index) => (
                                                <li key={index}>{feature}</li>
                                            ),
                                        )}
                                    </ul>
                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {selectedProject.techStack.map(
                                            (tech) => (
                                                <span
                                                    key={tech}
                                                    className="bg-blue-100 text-blue-800 text-xs font-semibold px-2 py-1 rounded"
                                                >
                                                    {tech}
                                                </span>
                                            ),
                                        )}
                                    </div>
                                    <div className="flex gap-4 flex-wrap">
                                        <a
                                            href={selectedProject.liveLink}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="bg-green-500 text-white text-center py-2 px-4 rounded hover:bg-green-600 transition"
                                        >
                                            Live Demo
                                        </a>
                                        <a
                                            href={selectedProject.clientRepo}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="bg-gray-800 text-white text-center py-2 px-4 rounded hover:bg-gray-900 transition"
                                        >
                                            Client Repo
                                        </a>
                                        <a
                                            href={selectedProject.serverRepo}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="bg-gray-600 text-white text-center py-2 px-4 rounded hover:bg-gray-700 transition"
                                        >
                                            Server Repo
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </section>
        </div>
    );
};

export default Projects;
