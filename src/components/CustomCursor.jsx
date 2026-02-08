import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function CustomCursor() {
    const cursorRef = useRef(null);
    const followerRef = useRef(null);
    const [isHovering, setIsHovering] = useState(false);

    useEffect(() => {
        const cursor = cursorRef.current;
        const follower = followerRef.current;

        const onMouseMove = (e) => {
            gsap.to(cursor, {
                x: e.clientX,
                y: e.clientY,
                duration: 0,
            });
            gsap.to(follower, {
                x: e.clientX,
                y: e.clientY,
                duration: 0.1,
                ease: 'power2.out',
            });
        };

        const quoteOnQuoteHover = () => setIsHovering(true);
        const quoteOnQuoteLeave = () => setIsHovering(false);

        document.addEventListener('mousemove', onMouseMove);

        const hoverables = document.querySelectorAll('a, button, [data-hoverable="true"]');
        hoverables.forEach((el) => {
            el.addEventListener('mouseenter', quoteOnQuoteHover);
            el.addEventListener('mouseleave', quoteOnQuoteLeave);
        });

        // Re-attach listeners when DOM changes (basic implementation)
        const observer = new MutationObserver(() => {
            const newHoverables = document.querySelectorAll('a, button, [data-hoverable="true"]');
            newHoverables.forEach((el) => {
                el.removeEventListener('mouseenter', quoteOnQuoteHover);
                el.removeEventListener('mouseleave', quoteOnQuoteLeave);
                el.addEventListener('mouseenter', quoteOnQuoteHover);
                el.addEventListener('mouseleave', quoteOnQuoteLeave);
            });
        });
        observer.observe(document.body, { childList: true, subtree: true });

        return () => {
            document.removeEventListener('mousemove', onMouseMove);
            hoverables.forEach((el) => {
                el.removeEventListener('mouseenter', quoteOnQuoteHover);
                el.removeEventListener('mouseleave', quoteOnQuoteLeave);
            });
            observer.disconnect();
        };
    }, []);

    useEffect(() => {
        const cursor = cursorRef.current;
        const follower = followerRef.current;

        if (isHovering) {
            gsap.to(cursor, { scale: 0, duration: 0.1 });
            gsap.to(follower, { scale: 1.5, opacity: 0.5, backgroundColor: '#cf1736', duration: 0.2 });
        } else {
            gsap.to(cursor, { scale: 1, duration: 0.1 });
            gsap.to(follower, { scale: 1, opacity: 1, backgroundColor: 'transparent', duration: 0.2 });
        }
    }, [isHovering]);

    return (
        <>
            <div
                ref={cursorRef}
                className="fixed top-0 left-0 w-2 h-2 bg-primary rounded-full pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 mix-blend-difference"
            />
            <div
                ref={followerRef}
                className="fixed top-0 left-0 w-8 h-8 border border-primary rounded-full pointer-events-none z-[9998] -translate-x-1/2 -translate-y-1/2 transition-transform duration-200 ease-out mix-blend-difference"
            />
        </>
    );
}
