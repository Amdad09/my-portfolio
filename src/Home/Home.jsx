import React from 'react';
import Navbar from '../Navbar/Navbar';
import AboutMe from '../AboutMe/AboutMe';
import Projects from '../Projects/Projects';
import Contact from '../Contact/Contact';
import Banner from '../Banner/Banner';
import Footer from '../Footer/Footer';

const Home = () => {
    return (
        <div>
            <Navbar />
            <Banner/>
            <AboutMe />
            <Projects />
            <Contact />
            <Footer/>
            
        </div>
    );
};

export default Home;