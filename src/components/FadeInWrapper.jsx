// src/components/FadeInWrapper.jsx
import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

const FadeInWrapper = ({ children }) => {
    const location = useLocation();
    const [shouldAnimate, setShouldAnimate] = useState(false);

    useEffect(() => {
        // Resetujemo stanje i odmah ga postavljamo na true
        // da bi se animacija pokrenula pri svakom učitavanju (navigaciji)
        setShouldAnimate(false); 
        const timer = setTimeout(() => {
            setShouldAnimate(true);
        }, 50); // Kratko kašnjenje osigurava trigerovanje animacije

        // Čišćenje timera
        return () => clearTimeout(timer);
    }, [location.pathname]); // Trigeruje se pri svakoj promeni stranice

    return (
        <div 
            // Tailwind klase za animaciju
            className={`transition-opacity duration-1000 ease-in-out ${
                shouldAnimate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
        >
            {children}
        </div>
    );
};

export default FadeInWrapper;