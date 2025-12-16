import React from 'react';
import { Link } from 'react-router-dom';
// Uvozimo ikone za društvene mreže
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLinkedin, faGithub } from '@fortawesome/free-brands-svg-icons';
import { faEnvelope } from '@fortawesome/free-solid-svg-icons';

const Footer = () => {
    // Dinamički uzimamo trenutnu godinu
    const currentYear = new Date().getFullYear();

    // Vaši stvarni linkovi
    const linkedinUrl = "https://www.linkedin.com/in/djordje-teofanov-4b93082b3/";
    const githubUrl = "https://github.com/teofanov03";
    const emailAddress = "teofanovdjordje03@gmail.com"; // **PROMENITE OVO!**
    
    return (
        <footer className="bg-gray-900 text-white pt-12 pb-8">
            <div className="container mx-auto px-4 max-w-7xl">
                
                {/* GLAVNI GRID: 4 KOLONE */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 border-b border-gray-700 pb-10">
                    
                    {/* KOLONA 1: BREND I MISIJA */}
                    <div className="col-span-2 md:col-span-1">
                        <Link to="/" className="text-3xl font-extrabold tracking-wider">
                            {/* Stilizovani Inicijali */}
                            <span className="text-indigo-400 mr-1">D.</span>T.
                        </Link>
                        <p className="mt-3 text-gray-400 text-sm">
                            Full-Stack solutions engineered for business growth and seamless scalability using the MERN stack.
                        </p>
                    </div>

                    {/* KOLONA 2: NAVIGACIJA */}
                    <div>
                        <h4 className="text-lg font-semibold mb-4 text-indigo-400">Quick Links</h4>
                        <ul className="space-y-2 text-gray-400 text-sm">
                            <li><Link to="/services" className="hover:text-white transition">Our Services</Link></li>
                            <li><Link to="/projects" className="hover:text-white transition">Portfolio</Link></li>
                            <li><Link to="/contact" className="hover:text-white transition">Get Started</Link></li>
                        </ul>
                    </div>

                    {/* KOLONA 3: KONTAKT I SOCIALS */}
                    <div>
                        <h4 className="text-lg font-semibold mb-4 text-indigo-400">Connect</h4>
                        <ul className="space-y-3 text-gray-400 text-sm">
                             {/* Email */}
                            <li className="flex items-center">
                                <FontAwesomeIcon icon={faEnvelope} className="mr-2 text-indigo-400" />
                                <a href={`mailto:${emailAddress}`} className="hover:text-white transition break-all">{emailAddress}</a>
                            </li>
                            {/* LinkedIn */}
                            <li className="flex items-center">
                                <FontAwesomeIcon icon={faLinkedin} className="mr-2 text-indigo-400" />
                                <a href={linkedinUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white transition">LinkedIn</a>
                            </li>
                            {/* GitHub */}
                            <li className="flex items-center">
                                <FontAwesomeIcon icon={faGithub} className="mr-2 text-indigo-400" />
                                <a href={githubUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white transition">GitHub</a>
                            </li>
                        </ul>
                    </div>

                    {/* KOLONA 4: CTA ZA PROJEKTE */}
                    <div className="col-span-2 md:col-span-1">
                        <h4 className="text-lg font-semibold mb-4 text-indigo-400">Ready to Launch?</h4>
                        <p className="text-gray-400 mb-4 text-sm">
                            Let's discuss how modern MERN stack technology can transform your online presence.
                        </p>
                        <Link 
                            to="/contact" 
                            className="inline-block px-5 py-2 text-sm font-bold text-gray-900 bg-indigo-400 rounded-lg hover:bg-indigo-500 transition duration-300 shadow-lg"
                        >
                            Book a Free Consultation
                        </Link>
                    </div>
                </div>

                {/* COPYRIGHT SEKCIJA */}
                <div className="mt-8 text-center text-gray-500 text-sm">
                    &copy; {currentYear} D.T. | MERN Stack & Rapid Deployment. All rights reserved. Crafted with React, Node.js, and Tailwind CSS.
                </div>
                
            </div>
        </footer>
    );
};

export default Footer;