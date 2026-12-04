import React, { useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/hero";
import Highlights from "./components/Highlights";
import FeaturedProjects from "./components/FeaturedProject";
import About from "./components/About";
import Experiance from "./components/Experiance";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ProjectDetails from "./components/ProjectDetails";

const ScrollManager = () => {
    const { pathname, hash } = useLocation();
    useEffect(() => {
        if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
        else window.scrollTo(0, 0);
    }, [pathname, hash]);
    return null;
};

const Home = () => (
    <>
        <Hero />
        <Highlights />
        <FeaturedProjects />
        <About />
        <Experiance />
        <Contact />
    </>
);

const App = () => {
    return (
        <BrowserRouter>
            <ScrollManager />
            <Navbar />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/projects/:slug" element={<ProjectDetails />} />
            </Routes>
            <Footer />
        </BrowserRouter>
    )
}

export default App