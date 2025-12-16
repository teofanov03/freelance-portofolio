import React from 'react';
import FadeInWrapper from '../components/FadeInWrapper';
const HomePage = () => {
    return (
        <FadeInWrapper>
        <div className="min-h-screen bg-white">
            
            {/* -------------------- 1. HERO SEKCIJA -------------------- */}
            <section className="relative pt-24 pb-20 md:pt-32 md:pb-40 overflow-hidden bg-gray-50">
                <div className="container mx-auto px-4 max-w-7xl">
                    <div className="flex flex-wrap items-center">
                        
                        {/* LEVA STRANA: PORUKA I CTA */}
                        <div className="w-full lg:w-6/12 mb-12 lg:mb-0">
                            <span className="text-sm font-semibold uppercase tracking-widest text-indigo-600 mb-3 block">
                                FULL-STACK WEB DEVELOPMENT
                            </span>
                            <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
                                Launch Your Business Online in <span className="text-indigo-600">Under 10 Days.</span>
                            </h1>
                            <p className="text-xl text-gray-600 mb-8 max-w-lg">
                                I build fast, professional, and SEO-optimized websites (4-6 pages) using React and Node.js, specifically designed for small and mid-sized businesses.
                            </p>
                            
                            <div className="flex flex-wrap gap-4">
                                
                                {/* GLAVNI CTA DUGME */}
                                <a 
                                    href="/contact" 
                                    className="px-8 py-3 text-lg font-bold text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition duration-300 shadow-xl transform hover:scale-[1.03]"
                                >
                                    Start Winning Customers Now
                                </a>

                                {/* SEKUNDARNI CTA DUGME */}
                                <a 
                                    href="/projects" 
                                    className="px-8 py-3 text-lg font-bold text-indigo-600 border-2 border-indigo-200 rounded-lg hover:bg-indigo-50 transition duration-300"
                                >
                                    View Recent Work
                                </a>
                            </div>
                        </div>

                        {/* DESNA STRANA: VIZUELNI PRIKAZ (Mock-up) */}
                        <div className="w-full lg:w-6/12 flex justify-center lg:justify-end">
                            <div className="relative mx-auto w-full max-w-lg lg:max-w-2xl">
                                
                                
                                    <img src="mockup.jpg" alt="Professional MERN Stack Website Mockup" className="w-full h-auto rounded-xl border-8 border-white shadow-2xl"/>
                                
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* -------------------- KRAJ HERO SEKCIJE -------------------- */}

         

    {/* -------------------- 2. SERVICES OVERVIEW SEKCIJA -------------------- */}
    <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-7xl">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-4">
                What Can I Build For You?
            </h2>
            <p className="text-xl text-gray-500 text-center mb-12 max-w-3xl mx-auto">
                Tailored web solutions designed to solve your business challenges and drive immediate results.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                
                {/* KARTICA 1: Foundation (Osnovni sajt) */}
                <div className="bg-gray-50 p-6 rounded-xl shadow-lg border-t-4 border-indigo-600 flex flex-col items-start">
                    <div className="text-3xl text-indigo-600 mb-4">
                        <i className="fas fa-layer-group"></i> 
                    </div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-3">Foundation Websites (4-6 Pages)</h3>
                    <p className="text-gray-600 mb-4 grow">
                        The perfect starting point for your business. Get a professional, fast-loading, mobile-friendly online presence in just days. Includes basic SEO setup.
                    </p>
                    <a href="/services#foundation" className="text-indigo-600 font-semibold hover:text-indigo-800 transition">
                        Learn More &rarr;
                    </a>
                </div>

                {/* KARTICA 2: Dynamic Growth (Prilagođeni sajtovi) */}
                <div className="bg-gray-50 p-6 rounded-xl shadow-lg border-t-4 border-indigo-600 flex flex-col items-start">
                    <div className="text-3xl text-indigo-600 mb-4">
                        <i className="fas fa-rocket"></i>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-3">Custom Web Applications</h3>
                    <p className="text-gray-600 mb-4 grow">
                        Need dynamic features like booking systems, custom calculators, or data dashboards? I build custom applications tailored exactly to your unique business logic.
                    </p>
                    <a href="/services#custom" className="text-indigo-600 font-semibold hover:text-indigo-800 transition">
                        Learn More &rarr;
                    </a>
                </div>

                {/* KARTICA 3: Full-Stack Advantage (E-commerce / Tehnološki stek) */}
                <div className="bg-gray-50 p-6 rounded-xl shadow-lg border-t-4 border-indigo-600 flex flex-col items-start">
                    <div className="text-3xl text-indigo-600 mb-4">
                        <i className="fas fa-cogs"></i>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-3">E-commerce & Scalable Systems</h3>
                    <p className="text-gray-600 mb-4 grow">
                        Leverage the power of the MERN stack for scalable online stores, inventory management systems, and high-traffic applications. Built to grow.
                    </p>
                    <a href="/services#ecommerce" className="text-indigo-600 font-semibold hover:text-indigo-800 transition">
                        Learn More &rarr;
                    </a>
                </div>

            </div>
        </div>
    </section>
    {/* -------------------- KRAJ SERVICES OVERVIEW SEKCIJE -------------------- */}


            
        </div>
        </FadeInWrapper>
    );
};

export default HomePage;