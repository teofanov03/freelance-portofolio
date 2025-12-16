import React from 'react';
import FadeInWrapper from '../components/FadeInWrapper';
// Ova komponenta bi mogla biti izdvojena u src/components/ProjectCard.jsx
const ProjectCaseStudy = ({ title, description, technologies, link, image, isFeatured = false }) => (
    <div className={`bg-white rounded-xl shadow-2xl overflow-hidden transition duration-300 hover:shadow-indigo-300/50 ${isFeatured ? 'lg:col-span-2' : ''}`}>
        <div className="flex flex-wrap">
            
            {/* LEVA STRANA: SLIKA PROJEKTA */}
            <div className={`w-full ${isFeatured ? 'lg:w-7/12' : 'lg:w-full'} h-72 md:h-96 bg-gray-200 flex items-center justify-center`}>
                <img 
                    src={image || "https://via.placeholder.com/800x600?text=Project+Visual"} 
                    alt={title} 
                    className="w-full h-full object-cover" 
                />
            </div>
            
            {/* DESNA STRANA: TEKST I DETALJI */}
            <div className={`p-6 md:p-8 w-full ${isFeatured ? 'lg:w-5/12' : 'lg:w-full'} flex flex-col justify-between`}>
                <div>
                    <span className={`text-sm font-semibold uppercase tracking-widest ${isFeatured ? 'text-red-600' : 'text-indigo-600'} mb-2 block`}>
                        {isFeatured ? 'FEATURED CASE STUDY' : 'Web Application'}
                    </span>
                    <h3 className="text-3xl font-bold text-gray-900 mb-3">{title}</h3>
                    <p className="text-gray-600 mb-4">{description}</p>

                    <div className="mb-4">
                        <h4 className="font-semibold text-gray-700 mb-2">Key Technologies:</h4>
                        <p className="text-sm text-gray-500 italic">{technologies.join(' | ')}</p>
                    </div>
                </div>

                <div className="mt-4 flex gap-4">
                    <a 
                        href={link} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="px-6 py-2 text-white bg-indigo-600 rounded-lg font-semibold hover:bg-indigo-700 transition"
                    >
                        View Live Project
                    </a>
                    {/* Opcionalno dodajte link za GitHub ako želite */}
                </div>
            </div>
        </div>
    </div>
);


const ProjectsPage = () => {
    // Definišite podatke za sve Vaše projekte
    const projects = [
        {
            title: "Scalable MERN E-commerce Platform",
            description: "A complete, high-performance online store with custom product management, secure JWT authentication, and a **mock payment logic layer.** The platform is fully ready for secure payment gateway integration (Stripe/PayPal) upon deployment.",
            technologies: ["React", "Node.js/Express", "MongoDB", "Redux", "Tailwind CSS", "JWT Auth", "Payment Logic"],
            link: "https://ecommerce-frontend-jnlf.vercel.app/", // Stvarni URL Vašeg projekta
            isFeatured: true,
            image: "shop.png"
        },
        {
            title: "Restaurant High-Conversion Landing Page", // Promenjen naslov
            description: "A professional, single-page website focused entirely on user action (e.g., viewing a menu or booking). Built for extremely fast loading speed and immediate business impact.",
            technologies: ["React", "Tailwind CSS", "SEO Optimization"],
            link: "https://bellagio-frontend.vercel.app/",
            image: "restoran.png"
        },
        {
            title: "Full-Stack Custom Business Portal",
            description: "A comprehensive MERN solution for small business data management (e.g., directory listings, services) with an intuitive Front-end interface and robust Back-end API. This project showcases the entire MERN stack.",
            technologies: ["React", "Node.js/Express", "MongoDB", "REST API", "Tailwind CSS"],
            link: "https://business-website-js6c.vercel.app/",
            image: "biznis.png"
        }
    ];

    return (
        <FadeInWrapper>
        <div className="bg-gray-50 py-20 md:py-24">
            <div className="container mx-auto px-4 max-w-7xl">
                
                <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 text-center mb-4">
                    My Recent Web Development Projects
                </h1>
                <p className="text-xl text-gray-600 text-center mb-16 max-w-3xl mx-auto">
                    A selection of case studies demonstrating technical depth, attention to detail, and a focus on solving business problems.
                </p>

                {/* Grid za Projekate, E-commerce zauzima 2 kolone */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                    {projects.map((project, index) => (
                        <ProjectCaseStudy 
                            key={index}
                            {...project}
                        />
                    ))}
                </div>

            </div>
            
            {/* CTA SEkcija - pozovite ih da Vas kontaktiraju nakon pregleda radova */}
            <section className="mt-20 py-16 bg-indigo-600 text-white">
                <div className="container mx-auto px-4 max-w-7xl text-center">
                    <h2 className="text-3xl md:text-4xl font-bold mb-3">
                        Ready to Transform Your Business?
                    </h2>
                    <p className="text-xl text-indigo-200 mb-8">
                        If you like what you see, let's discuss how I can apply these skills to your next project.
                    </p>
                    <a 
                        href="/contact" 
                        className="px-8 py-3 text-lg font-bold text-indigo-600 bg-white rounded-lg hover:bg-gray-100 transition duration-300 shadow-xl inline-block max-w-full"
                    >
                        Start Your Free Consultation
                    </a>
                </div>
            </section>
        </div>
        </FadeInWrapper>
    );
};

export default ProjectsPage;