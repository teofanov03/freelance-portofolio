import React from 'react';
import FadeInWrapper from '../components/FadeInWrapper';

const ServicesPage = () => {
  return (
    <FadeInWrapper>
      <div className="bg-white">

        {/* -------------------- 1. HERO SECTION -------------------- */}
        <section className="bg-indigo-700 text-white py-20 md:py-32">
          <div className="container mx-auto px-4 max-w-7xl text-center">
            <h1 className="text-5xl md:text-6xl font-extrabold mb-4">
              Full-Stack Web Solutions That Drive Growth
            </h1>
            <p className="text-xl text-indigo-200 max-w-3xl mx-auto">
              From fast, high-impact business websites to custom web applications,
              I build modern, secure, and scalable solutions tailored to real business goals.
            </p>
          </div>
        </section>

        {/* -------------------- 2. SERVICES PACKAGES -------------------- */}
        <section className="py-20 md:py-24 bg-gray-50">
          <div className="container mx-auto px-4 max-w-7xl">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-12">
              Choose the Right Solution for Your Business
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">

              {/* FOUNDATION */}
              <div className="bg-white p-8 rounded-xl shadow-2xl border-t-8 border-indigo-500 flex flex-col">
                <h3 className="text-3xl font-bold text-indigo-600 mb-3">
                  Foundation Package
                </h3>
                <p className="text-gray-600 mb-4">
                  Best for local businesses, restaurants, salons, and service providers
                  who need a professional online presence — fast.
                </p>

                <p className="text-4xl font-extrabold text-gray-900 mb-2">
                  Starting at $300+
                </p>
                <p className="text-sm text-gray-500 mb-6">
                  Final price depends on features, content, and integrations.
                </p>

                <ul className="space-y-3 text-gray-700 grow">
                  <li>✔ Fast 4–6 page business website</li>
                  <li>✔ Mobile-first, fully responsive design</li>
                  <li>✔ Contact form (turn visitors into leads)</li>
                  <li>✔ Basic SEO setup (helps customers find you on Google)</li>
                  <li>✔ Clean, modern UI with clear call-to-actions</li>
                  <li>✔ Delivery in ~7 days</li>
                </ul>

                <a
                  href="/contact"
                  className="mt-8 w-full text-center py-3 font-bold text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition"
                >
                  Get My Website Started
                </a>
              </div>

              {/* GROWTH */}
              <div className="bg-white p-8 rounded-xl shadow-2xl ring-4 ring-indigo-600 border-t-8 border-indigo-800 flex flex-col transform scale-[1.03]">
                <h3 className="text-3xl font-bold text-indigo-800 mb-3">
                  Growth Package
                </h3>
                <p className="text-gray-600 mb-4">
                  Ideal for businesses that need bookings, dashboards,
                  user accounts, or dynamic data.
                </p>

                <p className="text-4xl font-extrabold text-indigo-600 mb-1">
                  Custom Quote
                </p>
                <p className="text-sm text-gray-500 mb-6 font-semibold">
                  Typical projects range from $500 – $800
                </p>

                <ul className="space-y-3 text-gray-700 grow">
                  <li>✔ Everything from the Foundation Package</li>
                  <li>✔ Custom backend (Node.js / Express)</li>
                  <li>✔ Dynamic content with MongoDB</li>
                  <li>✔ Booking systems, dashboards, or member areas</li>
                  <li>✔ Admin / CMS access to manage content</li>
                  <li>✔ Scalable architecture for future growth</li>
                </ul>

                <a
                  href="/contact"
                  className="mt-8 w-full text-center py-3 font-bold text-white bg-indigo-800 rounded-lg hover:bg-indigo-900 transition shadow-xl"
                >
                  Get a Free Project Estimate
                </a>
              </div>

              {/* ECOMMERCE */}
              <div className="bg-white p-8 rounded-xl shadow-2xl border-t-8 border-indigo-500 flex flex-col">
                <h3 className="text-3xl font-bold text-indigo-600 mb-3">
                  E-commerce / Web App
                </h3>
                <p className="text-gray-600 mb-6">
                  Built for businesses focused on online sales, automation,
                  and complex workflows.
                </p>

                <p className="text-4xl font-extrabold text-gray-900 mb-6">
                  Project Based
                </p>

                <ul className="space-y-3 text-gray-700 grow">
                  <li>✔ Complete e-commerce or custom web application</li>
                  <li>✔ Secure payments (Stripe / PayPal)</li>
                  <li>✔ Authentication & role-based access (JWT)</li>
                  <li>✔ Product, order & inventory management</li>
                  <li>✔ Long-term scalability & support options</li>
                </ul>

                <a
                  href="/contact"
                  className="mt-8 w-full text-center py-3 font-bold text-indigo-600 border-2 border-indigo-600 rounded-lg hover:bg-indigo-50 transition"
                >
                  Discuss My Project
                </a>
              </div>

            </div>

            {/* TRUST LINE */}
            <p className="text-center text-sm text-gray-500 mt-12">
              ✅ Clear communication • No hidden costs • Business-focused delivery
            </p>
          </div>
        </section>

        {/* -------------------- 3. WHY FULL STACK -------------------- */}
        <section className="py-20 md:py-24 bg-gray-900 text-white">
          <div className="container mx-auto px-4 max-w-7xl flex flex-wrap items-center">
            <div className="w-full lg:w-1/2 mb-10 lg:mb-0 lg:pr-12">
              <h2 className="text-4xl font-bold mb-3">
                Why Full-Stack MERN Development?
              </h2>
              <p className="text-gray-300 mb-4">
                One developer. One workflow. Less friction. Faster delivery.
              </p>
              <p className="text-indigo-200 text-lg mb-6">
                The MERN stack (MongoDB, Express, React, Node.js) is the modern standard
                for fast, secure, and scalable web applications.
              </p>
              <p className="text-indigo-200 text-lg">
                You get a single technical point of contact, clean integration
                between front-end and back-end, and a product built to scale.
              </p>
            </div>

            <div className="w-full lg:w-1/2 grid grid-cols-2 gap-6">
              {[
                { title: "React.js", desc: "Fast, interactive user interfaces." },
                { title: "Node.js / Express", desc: "Secure and scalable backend logic." },
                { title: "MongoDB", desc: "Flexible and scalable data storage." },
                { title: "Tailwind CSS", desc: "Modern, clean, responsive UI." },
              ].map((tech) => (
                <div
                  key={tech.title}
                  className="p-6 bg-gray-800 rounded-lg shadow-lg border-l-4 border-indigo-500"
                >
                  <h3 className="text-lg font-bold mb-1">{tech.title}</h3>
                  <p className="text-gray-400 text-sm">{tech.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

      </div>
    </FadeInWrapper>
  );
};

export default ServicesPage;
