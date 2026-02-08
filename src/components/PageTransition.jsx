import { useRef, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import gsap from 'gsap';

export default function PageTransition({ children }) {
    const location = useLocation();
    const nodeRef = useRef(null);

    useEffect(() => {
        if (!nodeRef.current) return;

        // Simple fade-in animation on route change
        gsap.fromTo(
            nodeRef.current,
            { opacity: 0, y: 10 },
            { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }
        );
    }, [location.pathname]);

    return (
        <div ref={nodeRef} className="page-transition-container">
            {children}
        </div>
    );
}
