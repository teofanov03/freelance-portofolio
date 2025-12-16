import React from 'react';
import FadeInWrapper from '../components/FadeInWrapper';
const ServicesPage = () => {
    return (
        <FadeInWrapper>
        <div className="bg-white">

            {/* -------------------- 1. HERO/UVOD SEKCIJA -------------------- */}
            <section className="bg-indigo-700 text-white py-20 md:py-32">
                <div className="container mx-auto px-4 max-w-7xl text-center">
                    <h1 className="text-5xl md:text-6xl font-extrabold mb-4">
                        Full-Stack Solutions That Drive Growth
                    </h1>
                    <p className="text-xl text-indigo-200 max-w-3xl mx-auto">
                        From simple, high-impact business websites to custom web applications, I deliver modern, secure, and scalable digital tools tailored to your goals.
                    </p>
                </div>
            </section>

            {/* -------------------- 2. DETALJNI PAKETI USLUGA -------------------- */}
            <section className="py-20 md:py-24 bg-gray-50">
                <div className="container mx-auto px-4 max-w-7xl">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-12">
                        Choose Your Path to Professional Web Presence
                    </h2>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
                        
                        {/* PAKET 1: FOUNDATION PACKAGE */}
                        <div id="foundation" className="bg-white p-8 rounded-xl shadow-2xl border-t-8 border-indigo-500 flex flex-col">
                            <h3 className="text-3xl font-bold text-indigo-600 mb-3">Foundation Package</h3>
                            <p className="text-gray-500 mb-6">The fastest, most affordable way to get a professional web presence.</p>
                            
                            <p className="text-4xl font-extrabold text-gray-900 mb-6">Flat Rate: $300</p>

                            <ul className="space-y-3 text-gray-700 grow">
                                <li className="flex items-start">
                                    <span className="text-green-500 mr-2">✔</span> Fast 4-6 Page Website (Home, Services, Contact, etc.)
                                </li>
                                <li className="flex items-start">
                                    <span className="text-green-500 mr-2">✔</span> Fully Responsive (Mobile-First Design)
                                </li>
                                <li className="flex items-start">
                                    <span className="text-green-500 mr-2">✔</span> Contact Form Integration (Lead Capture)
                                </li>
                                <li className="flex items-start">
                                    <span className="text-green-500 mr-2">✔</span> Basic SEO Setup (Google Optimization)
                                </li>
                                <li className="flex items-start">
                                    <span className="text-green-500 mr-2">✔</span> 1 Week Delivery Time
                                </li>
                            </ul>
                            
                            <a href="/contact" className="mt-8 w-full text-center py-3 font-bold text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition duration-300">
                                Start Foundation
                            </a>
                        </div>
                        
                        {/* PAKET 2: GROWTH PACKAGE (NAJPOPULARNIJI) */}
                        <div id="custom" className="bg-white p-8 rounded-xl shadow-2xl ring-4 ring-indigo-600 border-t-8 border-indigo-800 flex flex-col transform scale-[1.03]">
                            <h3 className="text-3xl font-bold text-indigo-800 mb-3">Growth Package</h3>
                        <p className="text-gray-500 mb-6">The ideal solution for businesses needing custom logic and dynamic data.</p>
                        
                        <p className="text-4xl font-extrabold text-indigo-600 mb-6">Custom Quote</p>
                        
                        {/* ✅ NOVI, REALNIJI RASPON */}
                        <p className="text-base text-gray-500 mb-6 -mt-3.75 font-semibold">
                            Typical projects range from $500 - $800.
                        </p>
                            
                            <ul className="space-y-3 text-gray-700 grow">
                                <li className="flex items-start">
                                    <span className="text-green-500 mr-2">✔</span> **All features of Foundation Package**
                                </li>
                                <li className="flex items-start">
                                    <span className="text-green-500 mr-2">✔</span> Custom Backend (Node.js/Express)
                                </li>
                                <li className="flex items-start">
                                    <span className="text-green-500 mr-2">✔</span> Dynamic Content Integration (MongoDB)
                                </li>
                                <li className="flex items-start">
                                    <span className="text-green-500 mr-2">✔</span> Booking System, Member Area, or Custom Dashboard
                                </li>
                                <li className="flex items-start">
                                    <span className="text-green-500 mr-2">✔</span> Content Management System (CMS) Access
                                </li>
                            </ul>
                            
                            <a href="/contact" className="mt-8 w-full text-center py-3 font-bold text-white bg-indigo-800 rounded-lg hover:bg-indigo-900 transition duration-300 shadow-xl">
                                Request Custom Quote
                            </a>
                        </div>
                        
                        {/* PAKET 3: E-COMMERCE / WEB APP (PREMIUM) */}
                        <div id="ecommerce" className="bg-white p-8 rounded-xl shadow-2xl border-t-8 border-indigo-500 flex flex-col">
                            <h3 className="text-3xl font-bold text-indigo-600 mb-3">E-commerce / Web App</h3>
                            <p className="text-gray-500 mb-6">For businesses focused on high-traffic sales and complex systems.</p>
                            
                            <p className="text-4xl font-extrabold text-gray-900 mb-6">Project Based</p>

                            <ul className="space-y-3 text-gray-700 grow">
                                <li className="flex items-start">
                                    <span className="text-green-500 mr-2">✔</span> Complete E-commerce Platform (Storefront & Admin)
                                </li>
                                <li className="flex items-start">
                                    <span className="text-green-500 mr-2">✔</span> Secure Payment Gateway Integration (Stripe/PayPal)
                                </li>
                                <li className="flex items-start">
                                    <span className="text-green-500 mr-2">✔</span> Advanced User Authentication (JWT)
                                </li>
                                <li className="flex items-start">
                                    <span className="text-green-500 mr-2">✔</span> Dedicated Product and Inventory Management
                                </li>
                                <li className="flex items-start">
                                    <span className="text-green-500 mr-2">✔</span> Ongoing Tech Support Options
                                </li>
                            </ul>
                            
                            <a href="/contact" className="mt-8 w-full text-center py-3 font-bold text-indigo-600 border-2 border-indigo-600 rounded-lg hover:bg-indigo-50 transition duration-300">
                                Discuss E-commerce Project
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* -------------------- 3. SEKCIJA: ZAŠTO FULL-STACK (TRUST BUILDER) -------------------- */}
            <section className="py-20 md:py-24 bg-gray-900 text-white">
                <div className="container mx-auto px-4 max-w-7xl">
                    <div className="flex flex-wrap items-center">
                        <div className="w-full lg:w-1/2 mb-10 lg:mb-0 lg:pr-12">
                            <h2 className="text-4xl font-bold mb-4">
                                Why Choose Full-Stack MERN Development?
                            </h2>
                            <p className="text-indigo-200 text-lg mb-6">
                                The **MERN Stack** (MongoDB, Express, React, Node.js) offers unmatched speed, reliability, and scalability. It is the modern standard for high-performance web applications.
                            </p>
                            <p className="text-indigo-200 text-lg">
                                By choosing a Full-Stack developer, you benefit from a streamlined process, perfect integration between front-end and back-end, and a single point of technical contact.
                            </p>
                        </div>
                        
                        {/* Tehnološke Ikonice / Lista */}
                        <div className="w-full lg:w-1/2">
    <div className="grid grid-cols-2 gap-6">
        {[
            { title: "React.js", titleShort: "React.js", desc: "Dynamic and fast user interfaces." },
            // 🛑 OVDE JE IZMENA: Dodajemo kraću verziju naslova
            { title: "Node.js/Express", titleShort: "Node.js (Backend)", desc: "Robust and secure server-side logic." }, 
            { title: "MongoDB", titleShort: "MongoDB", desc: "Flexible, scalable database handling." },
            { title: "Tailwind CSS", titleShort: "Tailwind CSS", desc: "Rapid, modern, utility-first styling." },
        ].map((tech) => (
            <div key={tech.title} className="p-6 bg-gray-800 rounded-lg shadow-lg border-l-4 border-indigo-500">
                {/* 🛑 Koristimo manji font za mobilni (md:text-xl) i overflow-wrap: break-word */}
                <h3 className="text-lg md:text-xl font-bold mb-1 wrap-break-word">
                    {/* Na mobilnom (do md veličine) koristi titleShort, inače koristi title */}
                    <span className="md:hidden">{tech.titleShort}</span>
                    <span className="hidden md:inline">{tech.title}</span>
                </h3>
                <p className="text-gray-400 text-sm">{tech.desc}</p>
            </div>
        ))}
    </div>
</div>
                    </div>
                </div>
            </section>
        </div>
        </FadeInWrapper>
    );
};

export default ServicesPage;