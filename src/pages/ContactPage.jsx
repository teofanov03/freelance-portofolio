import React, { useState } from 'react';
import FadeInWrapper from '../components/FadeInWrapper';
const ContactPage = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        projectDescription: '',
        budget: ''
    });

    const [submissionStatus, setSubmissionStatus] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmissionStatus('Sending...');

        // 🛑 NAPOMENA: U PRAKSI, OVDE BI IŠAO API POZIV
        // koji bi poslao podatke na Vaš Node.js backend ili na servis
        // kao što je Formspree, Netlify Forms, ili direktno preko Nodemailer-a.
        
        console.log('Form Data Sent:', formData);

        try {
            // Simulacija slanja forme (zamenite pravim API pozivom)
            await new Promise(resolve => setTimeout(resolve, 1500)); 
            
            setSubmissionStatus('Success! I will be in touch within 24 hours.');
            setFormData({ name: '', email: '', projectDescription: '', budget: '' }); // Resetovanje forme
        } catch (error) {
            setSubmissionStatus('Error! Failed to send message. Please try emailing me directly.');
            console.error('Submission Error:', error);
        }
    };


    return (
        <FadeInWrapper>
        <div className="bg-white py-20 md:py-24">
            <div className="container mx-auto px-4 max-w-7xl">
                
                <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 text-center mb-4">
                    Let's Build Something Great Together
                </h1>
                <p className="text-xl text-gray-600 text-center mb-12 max-w-2xl mx-auto">
                    Tell me about your project, goals, and budget. The more detail you provide, the faster we can start planning.
                </p>

                <div className="flex flex-wrap -mx-4">
                    
                    {/* LEVA STRANA: KONTAKT FORMA */}
                    <div className="w-full lg:w-7/12 px-4 mb-12 lg:mb-0">
                        <div className="bg-gray-50 p-8 md:p-10 rounded-xl shadow-2xl">
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Your Name</label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500"
                                    />
                                </div>
                                
                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Business Email</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="budget" className="block text-sm font-medium text-gray-700 mb-1">
                                        Estimated Budget (e.g., $300 - $1500)
                                    </label>
                                    <input
                                        type="text"
                                        id="budget"
                                        name="budget"
                                        value={formData.budget}
                                        onChange={handleChange}
                                        required
                                        placeholder="This helps me tailor the best solution for you."
                                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500"
                                    />
                                </div>
                                
                                <div>
                                    <label htmlFor="projectDescription" className="block text-sm font-medium text-gray-700 mb-1">
                                        Tell Me About Your Project Needs
                                    </label>
                                    <textarea
                                        id="projectDescription"
                                        name="projectDescription"
                                        rows="5"
                                        value={formData.projectDescription}
                                        onChange={handleChange}
                                        required
                                        placeholder="Are you building a 4-page site, a custom app, or e-commerce? What are your key features?"
                                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500"
                                    ></textarea>
                                </div>

                                {/* STATUS PORUKA */}
                                {submissionStatus && (
                                    <p className={`font-semibold ${
                                        submissionStatus.startsWith('Success') ? 'text-green-600' : 
                                        submissionStatus.startsWith('Error') ? 'text-red-600' : 'text-indigo-600'
                                    }`}>
                                        {submissionStatus}
                                    </p>
                                )}

                                <button
                                    type="submit"
                                    disabled={submissionStatus === 'Sending...'}
                                    className="w-full py-3 px-4 bg-indigo-600 text-white font-bold rounded-lg hover:bg-indigo-700 transition duration-300 shadow-md disabled:bg-indigo-400"
                                >
                                    {submissionStatus === 'Sending...' ? 'Sending Message...' : 'Send Project Inquiry'}
                                </button>
                            </form>
                        </div>
                    </div>
                    
                    {/* DESNA STRANA: DIREKTNE INFO I CTA */}
                    <div className="w-full lg:w-5/12 px-4">
                        <div className="p-8 md:p-10 bg-indigo-800 text-white rounded-xl shadow-2xl h-full flex flex-col justify-center">
                            <h3 className="text-3xl font-bold mb-6">Direct Contact</h3>

                            <div className="space-y-6">
                                {/* Email */}
                                <div className="flex items-start">
                                    <span className="text-2xl text-indigo-300 mr-4">
                                        <i className="fas fa-envelope"></i> {/* (Ikonica) */}
                                    </span>
                                    <div>
                                        <p className="font-semibold">Email (Preferred)</p>
                                        <a href="mailto:teofanovdjordje03@gmail.com" className="text-lg text-indigo-100 hover:text-white transition break-all">
                                            teofanovdjordje03@gmail.com
                                        </a>
                                    </div>
                                </div>

                                {/* LinkedIn */}
                                <div className="flex items-start">
                                    <span className="text-2xl text-indigo-300 mr-4">
                                        <i className="fab fa-linkedin"></i> {/* (Ikonica) */}
                                    </span>
                                    <div>
                                        <p className="font-semibold">Professional Profile</p>
                                        <a href="https://www.linkedin.com/in/djordje-teofanov-4b93082b3/" target="_blank" rel="noopener noreferrer" className="text-lg text-indigo-100 hover:text-white transition">
                                            /djordje-teofanov-4b93082b3
                                        </a>
                                    </div>
                                </div>

                                {/* GitHub */}
                                <div className="flex items-start">
                                    <span className="text-2xl text-indigo-300 mr-4">
                                        <i className="fab fa-github"></i> {/* (Ikonica) */}
                                    </span>
                                    <div>
                                        <p className="font-semibold">Code Portfolio</p>
                                        <a href="https://github.com/teofanov03" target="_blank" rel="noopener noreferrer" className="text-lg text-indigo-100 hover:text-white transition">
                                            /teofanov03
                                        </a>
                                    </div>
                                </div>
                            </div>

                            <p className="mt-8 text-indigo-200 text-sm italic">
                                Note: All projects are handled with professionalism and complete confidentiality.
                            </p>
                        </div>
                    </div>
                </div>

            </div>
        </div>
        </FadeInWrapper>
    );
};

export default ContactPage;