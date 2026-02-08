import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { useMobileMenu } from '../context/MobileMenuContext';

export default function MobileMenu() {
    const { isOpen, closeMenu } = useMobileMenu();
    const menuRef = useRef(null);
    const overlayRef = useRef(null);
    const linksRef = useRef([]);

    useEffect(() => {
        const menu = menuRef.current;
        const overlay = overlayRef.current;
        const links = linksRef.current;

        if (isOpen) {
            gsap.to(overlay, {
                duration: 0.5,
                opacity: 1,
                pointerEvents: 'auto',
                ease: 'power2.out',
            });
            gsap.to(menu, {
                duration: 0.8,
                x: '0%',
                ease: 'power3.out',
            });
            gsap.fromTo(
                links,
                { y: 50, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, delay: 0.2, ease: 'power2.out' }
            );
        } else {
            gsap.to(overlay, {
                duration: 0.5,
                opacity: 0,
                pointerEvents: 'none',
                ease: 'power2.in',
            });
            gsap.to(menu, {
                duration: 0.6,
                x: '100%',
                ease: 'power3.in',
            });
        }
    }, [isOpen]);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Menu', path: '/menu' },
        { name: 'Shop', path: '/shop' },
        { name: 'Our Story', path: '/story' },
        { name: 'Brew Guides', path: '/brewing-guide' },
        { name: 'Contact', path: '/contact' },
    ];

    return (
        <>
            <div
                ref={overlayRef}
                className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[9991] opacity-0 pointer-events-none"
                onClick={closeMenu}
            />
            <div
                ref={menuRef}
                className="fixed top-0 right-0 h-full w-full sm:w-[400px] bg-[#1a1515] z-[9992] translate-x-full shadow-2xl flex flex-col p-8 border-l border-[#38292b]"
            >
                <div className="flex justify-end mb-12">
                    <button onClick={closeMenu} className="text-white p-2 hover:text-primary transition-colors">
                        <span className="material-symbols-outlined text-4xl">close</span>
                    </button>
                </div>

                <nav className="flex flex-col gap-6">
                    {navLinks.map((link, index) => (
                        <Link
                            key={link.path}
                            to={link.path}
                            onClick={closeMenu}
                            ref={(el) => (linksRef.current[index] = el)}
                            className="text-3xl font-display italic text-white hover:text-primary transition-colors block"
                        >
                            {link.name}
                        </Link>
                    ))}
                </nav>

                <div className="mt-auto pt-8 border-t border-[#38292b] text-[#b89da2]">
                    <p className="text-sm mb-4">124 Vintage Avenue<br />Portland, OR 97205</p>
                    <div className="flex gap-4">
                        <a href="#" className="hover:text-white transition-colors">Instagram</a>
                        <a href="#" className="hover:text-white transition-colors">Twitter</a>
                    </div>
                </div>
            </div>
        </>
    );
}
