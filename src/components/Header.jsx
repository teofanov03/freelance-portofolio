import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
    // Stanje za upravljanje otvaranjem/zatvaranjem mobilnog menija
    const [isOpen, setIsOpen] = useState(false);

    const navItems = [
        { name: 'Home', path: '/' },
        { name: 'Services', path: '/services' },
        { name: 'Projects', path: '/projects' },
    ];

    return (
        <header className="fixed w-full top-0 z-50 bg-white shadow-md">
            <div className="container mx-auto px-4 max-w-7xl">
                <nav className="flex items-center justify-between py-4">
                    
                    {/* BREND / LOGO */}
                    <Link to="/" className="text-2xl md:text-3xl font-extrabold text-gray-900 tracking-wider flex items-center">
            
                    {/* Inicijali sa stilom: D. T. */}
                    <span className="text-indigo-600 mr-1">D.</span>T. 
                    
                    {/* Dodatak za desktop: Jasna titula i fokus */}
                    <span className="hidden sm:inline text-xl ml-4 font-semibold text-gray-600">
                        | MERN Stack & Rapid Deployment
                    </span>
                </Link>

                    {/* DESKTOP NAVIGACIJA */}
                    <div className="hidden lg:flex items-center space-x-8">
                        {navItems.map((item) => (
                            <Link 
                                key={item.name}
                                to={item.path} 
                                className="text-gray-700 hover:text-indigo-600 font-medium transition duration-150"
                            >
                                {item.name}
                            </Link>
                        ))}
                        
                        {/* CTA DUGME */}
                        <Link 
                            to="/contact" 
                            className="ml-4 px-5 py-2 text-white bg-indigo-600 rounded-lg font-semibold hover:bg-indigo-700 transition duration-300 shadow-md"
                        >
                            Contact
                        </Link>
                    </div>

                    {/* MOBILNI BURGER DUGME */}
                    <button 
                        className="lg:hidden p-2 rounded-lg text-gray-700 hover:bg-gray-100"
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        {/* Ikonica možete zameniti Font Awesome ili SVG ikonicom */}
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}></path>
                        </svg>
                    </button>
                </nav>
            </div>

            {/* MOBILNI MENI (Prikazuje se samo kada je isOpen true) */}
            {isOpen && (
                <div className="lg:hidden bg-white border-t border-gray-100 pb-4">
                    <div className="flex flex-col space-y-2 px-4">
                        {navItems.map((item) => (
                            <Link 
                                key={item.name}
                                to={item.path} 
                                onClick={() => setIsOpen(false)}
                                className="block py-2 text-gray-700 hover:text-indigo-600 hover:bg-gray-50 rounded-lg px-2 font-medium"
                            >
                                {item.name}
                            </Link>
                        ))}
                        <Link 
                            to="/contact" 
                            onClick={() => setIsOpen(false)}
                            className="mt-2 block w-full text-center px-4 py-2 text-white bg-indigo-600 rounded-lg font-semibold hover:bg-indigo-700 transition"
                        >
                            Start Project
                        </Link>
                    </div>
                </div>
            )}
        </header>
    );
};

export default Header;