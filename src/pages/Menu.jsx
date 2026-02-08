
import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useMobileMenu } from '../context/MobileMenuContext';
import MagneticButton from '../components/MagneticButton';

gsap.registerPlugin(ScrollTrigger);

export default function Menu() {
    const { openMenu } = useMobileMenu();
    const mainRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Hero Text Animation
            gsap.from('.hero-text', {
                y: 50,
                opacity: 0,
                duration: 1,
                ease: 'power3.out',
                delay: 0.2
            });

            // Menu Sections Stagger
            const sections = gsap.utils.toArray('.menu-section');
            sections.forEach(section => {
                gsap.from(section.querySelectorAll('.menu-item'), {
                    scrollTrigger: {
                        trigger: section,
                        start: 'top 80%',
                    },
                    y: 30,
                    opacity: 0,
                    duration: 0.8,
                    stagger: 0.1,
                    ease: 'power2.out'
                });
            });

        }, mainRef);
        return () => ctx.revert();
    }, []);

    return (
        <div ref={mainRef} className="bg-background-light dark:bg-background-dark font-display antialiased text-ink dark:text-[#e8e6e3] overflow-x-hidden selection:bg-primary selection:text-white">
            <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root">
                {/* Navigation */}
                <header className="sticky top-0 z-50 flex items-center justify-between whitespace-nowrap border-b border-solid border-b-[#e5e5e5] dark:border-b-[#38292b] bg-background-light/95 dark:bg-[#181112]/95 backdrop-blur-sm px-6 py-4 md:px-10 lg:px-20 transition-colors duration-300">
                    <div className="flex items-center gap-4">
                        <div className="size-8 text-primary">
                            <span className="material-symbols-outlined text-3xl">coffee_maker</span>
                        </div>
                        <h2 className="text-ink dark:text-white text-xl font-bold leading-tight tracking-[-0.015em]">The Curated Menu</h2>
                    </div>
                    <div className="hidden md:flex flex-1 justify-end items-center gap-8">
                        <nav className="flex items-center gap-9">
                            <Link className="text-ink/80 dark:text-white/80 hover:text-primary dark:hover:text-primary text-sm font-medium leading-normal transition-colors" to="/">Home</Link>
                            <Link className="text-primary text-sm font-bold leading-normal transition-colors" to="/menu">Menu</Link>
                            <Link className="text-ink/80 dark:text-white/80 hover:text-primary dark:hover:text-primary text-sm font-medium leading-normal transition-colors" to="/story">Origins</Link>
                            <Link className="text-ink/80 dark:text-white/80 hover:text-primary dark:hover:text-primary text-sm font-medium leading-normal transition-colors" to="/contact">Reserve</Link>
                        </nav>
                        <MagneticButton>
                            <Link to="/shop" className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-6 bg-primary hover:bg-red-700 transition-colors text-white text-sm font-bold leading-normal tracking-[0.015em] shadow-lg shadow-red-900/20">
                                <span className="truncate">Order Online</span>
                            </Link>
                        </MagneticButton>
                    </div>
                    {/* Mobile Menu Icon */}
                    <div className="md:hidden text-ink dark:text-white cursor-pointer" onClick={openMenu}>
                        <span className="material-symbols-outlined">menu</span>
                    </div>
                </header>
                {/* Main Content */}
                <main className="flex-1 flex flex-col items-center w-full">
                    {/* Hero Section */}
                    <div className="w-full relative h-[400px] md:h-[500px] flex items-center justify-center overflow-hidden">
                        {/* Background Image with Overlay */}
                        <div className="absolute inset-0 z-0" data-scroll data-scroll-speed="-0.5">
                            <img alt="Close up of dark roasted coffee beans and steam" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDwNhC4aKS1dabm1yvs0v4Hu37b3x--IPvHtdmLhuejNWFv0E1OKzRvUGb8PQIowCdUXTDRHE4ZhYMnqJlwe3lwWFYk8EO2jO46Cs_plswqEALpsSB3Vvn-43JsTIJWuJi1C4j1V8ur4NyayGRhvg2JlOQDrRnG1uLfWrrIKGhkLVKqYzWwSTs6ICnpLyrjumuLeRWjMv_T-oEIq1VIBQMB3Rc-lInFcAYziDao5gR1Tv-USyYryHwY6NAzkMdgW1fI9gFpihVcdtk" />
                            <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-[#181112] dark:to-[#181112]"></div>
                        </div>
                        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto flex flex-col items-center gap-6 hero-text">
                            <span className="text-primary font-medium tracking-[0.2em] uppercase text-sm md:text-base animate-fade-in">Est. 1924</span>
                            <h1 className="text-white text-5xl md:text-7xl font-display font-medium italic tracking-tight leading-tight drop-shadow-lg">
                                A Collection of Finest Roasts
                            </h1>
                            <p className="text-white/80 text-lg md:text-xl font-light max-w-2xl font-display">
                                Experience the heritage of artisanal brewing in a setting where time stands still.
                            </p>
                            <div className="pt-4">
                                <span className="material-symbols-outlined text-white/50 text-4xl animate-bounce">keyboard_arrow_down</span>
                            </div>
                        </div>
                    </div>
                    {/* Menu Content Container */}
                    <div className="w-full max-w-[1000px] px-4 md:px-8 py-12 md:py-20 flex flex-col gap-16 md:gap-24 relative">
                        {/* Decorative vertical line */}
                        <div className="absolute top-0 bottom-0 left-1/2 w-px bg-primary/10 -translate-x-1/2 hidden md:block z-0"></div>
                        {/* Section: Artisanal Brews */}
                        <section className="relative z-10 menu-section">
                            <div className="flex flex-col items-center mb-12 text-center">
                                <div className="text-primary mb-2">
                                    <span className="material-symbols-outlined text-3xl">local_cafe</span>
                                </div>
                                <h2 className="text-4xl md:text-5xl font-display italic text-ink dark:text-white mb-4">Artisanal Brews</h2>
                                <div className="h-px w-24 bg-primary/40"></div>
                                <p className="mt-4 text-ink/60 dark:text-white/60 italic max-w-md">Single-origin beans roasted to perfection, highlighting delicate floral and fruity notes.</p>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-10">
                                {/* Item 1 */}
                                <div className="group flex items-start gap-4 p-4 rounded-xl hover:bg-primary/5 transition-all duration-300 border border-transparent hover:border-primary/10 menu-item">
                                    <div className="w-16 h-16 shrink-0 flex items-center justify-center rounded-full bg-[#f4ecd8] dark:bg-[#2a1e20] text-primary overflow-hidden shadow-inner">
                                        <span className="material-symbols-outlined text-3xl">eco</span>
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex justify-between items-baseline border-b border-dashed border-ink/20 dark:border-white/10 pb-1 mb-2">
                                            <h3 className="text-xl font-bold text-ink dark:text-white group-hover:text-primary transition-colors">Ethiopian Yirgacheffe</h3>
                                            <span className="text-lg font-medium text-ink/80 dark:text-white/80">$6.00</span>
                                        </div>
                                        <p className="text-sm text-ink/60 dark:text-[#b89da2] italic leading-relaxed">
                                            Bright acidity with intense floral notes of jasmine and bergamot. A light, tea-like body.
                                        </p>
                                    </div>
                                </div>
                                {/* Item 2 */}
                                <div className="group flex items-start gap-4 p-4 rounded-xl hover:bg-primary/5 transition-all duration-300 border border-transparent hover:border-primary/10 menu-item">
                                    <div className="w-16 h-16 shrink-0 flex items-center justify-center rounded-full bg-[#f4ecd8] dark:bg-[#2a1e20] text-primary overflow-hidden shadow-inner">
                                        <span className="material-symbols-outlined text-3xl">forest</span>
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex justify-between items-baseline border-b border-dashed border-ink/20 dark:border-white/10 pb-1 mb-2">
                                            <h3 className="text-xl font-bold text-ink dark:text-white group-hover:text-primary transition-colors">Sumatra Mandheling</h3>
                                            <span className="text-lg font-medium text-ink/80 dark:text-white/80">$5.50</span>
                                        </div>
                                        <p className="text-sm text-ink/60 dark:text-[#b89da2] italic leading-relaxed">
                                            Full-bodied and earthy with herbal undertones and a spicy finish. Low acidity.
                                        </p>
                                    </div>
                                </div>
                                {/* Item 3 */}
                                <div className="group flex items-start gap-4 p-4 rounded-xl hover:bg-primary/5 transition-all duration-300 border border-transparent hover:border-primary/10 menu-item">
                                    <div className="w-16 h-16 shrink-0 flex items-center justify-center rounded-full bg-[#f4ecd8] dark:bg-[#2a1e20] text-primary overflow-hidden shadow-inner">
                                        <span className="material-symbols-outlined text-3xl">water_drop</span>
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex justify-between items-baseline border-b border-dashed border-ink/20 dark:border-white/10 pb-1 mb-2">
                                            <h3 className="text-xl font-bold text-ink dark:text-white group-hover:text-primary transition-colors">Guatemala Antigua</h3>
                                            <span className="text-lg font-medium text-ink/80 dark:text-white/80">$5.75</span>
                                        </div>
                                        <p className="text-sm text-ink/60 dark:text-[#b89da2] italic leading-relaxed">
                                            Complex spice and cocoa notes with a hint of smoke. Balanced acidity and rich body.
                                        </p>
                                    </div>
                                </div>
                                {/* Item 4 */}
                                <div className="group flex items-start gap-4 p-4 rounded-xl hover:bg-primary/5 transition-all duration-300 border border-transparent hover:border-primary/10 menu-item">
                                    <div className="w-16 h-16 shrink-0 flex items-center justify-center rounded-full bg-[#f4ecd8] dark:bg-[#2a1e20] text-primary overflow-hidden shadow-inner">
                                        <span className="material-symbols-outlined text-3xl">emoji_nature</span>
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex justify-between items-baseline border-b border-dashed border-ink/20 dark:border-white/10 pb-1 mb-2">
                                            <h3 className="text-xl font-bold text-ink dark:text-white group-hover:text-primary transition-colors">Colombia Supremo</h3>
                                            <span className="text-lg font-medium text-ink/80 dark:text-white/80">$5.25</span>
                                        </div>
                                        <p className="text-sm text-ink/60 dark:text-[#b89da2] italic leading-relaxed">
                                            Sweet and nutty with caramel notes. Smooth, medium body and clean finish.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </section>
                        {/* Section: Vintage Espresso */}
                        <section className="relative z-10 menu-section">
                            <div className="flex flex-col items-center mb-12 text-center">
                                <div className="text-primary mb-2">
                                    <span className="material-symbols-outlined text-3xl">hourglass_empty</span>
                                </div>
                                <h2 className="text-4xl md:text-5xl font-display italic text-ink dark:text-white mb-4">Vintage Espresso</h2>
                                <div className="h-px w-24 bg-primary/40"></div>
                                <p className="mt-4 text-ink/60 dark:text-white/60 italic max-w-md">Classic preparations honoring the traditional Italian methods of extraction.</p>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-10">
                                {/* Item 1 */}
                                <div className="group flex items-start gap-4 p-4 rounded-xl hover:bg-primary/5 transition-all duration-300 border border-transparent hover:border-primary/10 menu-item">
                                    <div className="w-16 h-16 shrink-0 flex items-center justify-center rounded-full bg-[#f4ecd8] dark:bg-[#2a1e20] text-primary overflow-hidden shadow-inner">
                                        <span className="material-symbols-outlined text-3xl">contrast</span>
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex justify-between items-baseline border-b border-dashed border-ink/20 dark:border-white/10 pb-1 mb-2">
                                            <h3 className="text-xl font-bold text-ink dark:text-white group-hover:text-primary transition-colors">The 1920 Cortado</h3>
                                            <span className="text-lg font-medium text-ink/80 dark:text-white/80">$4.50</span>
                                        </div>
                                        <p className="text-sm text-ink/60 dark:text-[#b89da2] italic leading-relaxed">
                                            Equal parts espresso and steamed milk, cut to reduce acidity but retain flavor.
                                        </p>
                                    </div>
                                </div>
                                {/* Item 2 */}
                                <div className="group flex items-start gap-4 p-4 rounded-xl hover:bg-primary/5 transition-all duration-300 border border-transparent hover:border-primary/10 menu-item">
                                    <div className="w-16 h-16 shrink-0 flex items-center justify-center rounded-full bg-[#f4ecd8] dark:bg-[#2a1e20] text-primary overflow-hidden shadow-inner">
                                        <span className="material-symbols-outlined text-3xl">looks_two</span>
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex justify-between items-baseline border-b border-dashed border-ink/20 dark:border-white/10 pb-1 mb-2">
                                            <h3 className="text-xl font-bold text-ink dark:text-white group-hover:text-primary transition-colors">Doppio Ristretto</h3>
                                            <span className="text-lg font-medium text-ink/80 dark:text-white/80">$4.00</span>
                                        </div>
                                        <p className="text-sm text-ink/60 dark:text-[#b89da2] italic leading-relaxed">
                                            A double shot extracted with less water for a concentrated, sweeter, and more aromatic profile.
                                        </p>
                                    </div>
                                </div>
                                {/* Item 3 */}
                                <div className="group flex items-start gap-4 p-4 rounded-xl hover:bg-primary/5 transition-all duration-300 border border-transparent hover:border-primary/10 menu-item">
                                    <div className="w-16 h-16 shrink-0 flex items-center justify-center rounded-full bg-[#f4ecd8] dark:bg-[#2a1e20] text-primary overflow-hidden shadow-inner">
                                        <span className="material-symbols-outlined text-3xl">coffee</span>
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex justify-between items-baseline border-b border-dashed border-ink/20 dark:border-white/10 pb-1 mb-2">
                                            <h3 className="text-xl font-bold text-ink dark:text-white group-hover:text-primary transition-colors">Classic Macchiato</h3>
                                            <span className="text-lg font-medium text-ink/80 dark:text-white/80">$4.25</span>
                                        </div>
                                        <p className="text-sm text-ink/60 dark:text-[#b89da2] italic leading-relaxed">
                                            Espresso "stained" with a dollop of foamed milk. The true traditional serving.
                                        </p>
                                    </div>
                                </div>
                                {/* Item 4 */}
                                <div className="group flex items-start gap-4 p-4 rounded-xl hover:bg-primary/5 transition-all duration-300 border border-transparent hover:border-primary/10 menu-item">
                                    <div className="w-16 h-16 shrink-0 flex items-center justify-center rounded-full bg-[#f4ecd8] dark:bg-[#2a1e20] text-primary overflow-hidden shadow-inner">
                                        <span className="material-symbols-outlined text-3xl">local_bar</span>
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex justify-between items-baseline border-b border-dashed border-ink/20 dark:border-white/10 pb-1 mb-2">
                                            <h3 className="text-xl font-bold text-ink dark:text-white group-hover:text-primary transition-colors">Affogato</h3>
                                            <span className="text-lg font-medium text-ink/80 dark:text-white/80">$5.50</span>
                                        </div>
                                        <p className="text-sm text-ink/60 dark:text-[#b89da2] italic leading-relaxed">
                                            A scoop of vanilla gelato drowned in a hot shot of espresso. Dessert and coffee in one.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </section>
                        {/* Section: Hand-Picked Pastries */}
                        <section className="relative z-10 menu-section">
                            <div className="flex flex-col items-center mb-12 text-center">
                                <div className="text-primary mb-2">
                                    <span className="material-symbols-outlined text-3xl">bakery_dining</span>
                                </div>
                                <h2 className="text-4xl md:text-5xl font-display italic text-ink dark:text-white mb-4">Hand-Picked Pastries</h2>
                                <div className="h-px w-24 bg-primary/40"></div>
                                <p className="mt-4 text-ink/60 dark:text-white/60 italic max-w-md">Baked fresh daily using heritage grains and farm-fresh butter.</p>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-10">
                                {/* Item 1 */}
                                <div className="group flex items-start gap-4 p-4 rounded-xl hover:bg-primary/5 transition-all duration-300 border border-transparent hover:border-primary/10 menu-item">
                                    <div className="w-16 h-16 shrink-0 flex items-center justify-center rounded-full bg-[#f4ecd8] dark:bg-[#2a1e20] text-primary overflow-hidden shadow-inner">
                                        <span className="material-symbols-outlined text-3xl">cookie</span>
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex justify-between items-baseline border-b border-dashed border-ink/20 dark:border-white/10 pb-1 mb-2">
                                            <h3 className="text-xl font-bold text-ink dark:text-white group-hover:text-primary transition-colors">Almond Croissant</h3>
                                            <span className="text-lg font-medium text-ink/80 dark:text-white/80">$5.00</span>
                                        </div>
                                        <p className="text-sm text-ink/60 dark:text-[#b89da2] italic leading-relaxed">
                                            Double-baked with house-made frangipane and topped with toasted almond slices.
                                        </p>
                                    </div>
                                </div>
                                {/* Item 2 */}
                                <div className="group flex items-start gap-4 p-4 rounded-xl hover:bg-primary/5 transition-all duration-300 border border-transparent hover:border-primary/10 menu-item">
                                    <div className="w-16 h-16 shrink-0 flex items-center justify-center rounded-full bg-[#f4ecd8] dark:bg-[#2a1e20] text-primary overflow-hidden shadow-inner">
                                        <span className="material-symbols-outlined text-3xl">cake</span>
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex justify-between items-baseline border-b border-dashed border-ink/20 dark:border-white/10 pb-1 mb-2">
                                            <h3 className="text-xl font-bold text-ink dark:text-white group-hover:text-primary transition-colors">Lemon Poppy Scone</h3>
                                            <span className="text-lg font-medium text-ink/80 dark:text-white/80">$4.50</span>
                                        </div>
                                        <p className="text-sm text-ink/60 dark:text-[#b89da2] italic leading-relaxed">
                                            Buttery, crumbly texture with fresh lemon zest and a light vanilla bean glaze.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </section>
                        {/* Reservation Call to Action */}
                        <div className="mt-8 relative w-full flex justify-center">
                            <div className="w-full max-w-2xl bg-[#2a1e20] rounded-xl p-8 md:p-12 text-center border border-[#38292b] shadow-2xl relative overflow-hidden">
                                <div className="absolute top-0 right-0 p-4 opacity-10">
                                    <span className="material-symbols-outlined text-9xl text-white">table_restaurant</span>
                                </div>
                                <h3 className="text-3xl font-display font-bold text-white mb-4 relative z-10">Reserve Your Table</h3>
                                <p className="text-[#b89da2] mb-8 relative z-10">Immerse yourself in the atmosphere. Reservations recommended for weekend brunch and evening tastings.</p>
                                <MagneticButton>
                                    <Link to="/contact" className="relative z-10 min-w-[160px] cursor-pointer inline-flex items-center justify-center rounded-lg h-12 px-8 bg-primary hover:bg-red-700 text-white text-base font-bold leading-normal tracking-[0.015em] transition-all transform hover:scale-105 shadow-lg shadow-red-900/40">
                                        Make a Reservation
                                    </Link>
                                </MagneticButton>
                            </div>
                        </div>
                    </div>
                </main>
                {/* Footer */}
                <footer className="bg-[#120c0d] border-t border-[#38292b] text-white py-12 px-6">
                    <div className="max-w-[960px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
                        <div className="flex flex-col gap-4">
                            <div className="flex items-center justify-center md:justify-start gap-2 text-primary">
                                <span className="material-symbols-outlined text-2xl">coffee_maker</span>
                                <span className="font-bold text-lg tracking-wide text-white">THE CURATED MENU</span>
                            </div>
                            <p className="text-[#b89da2] text-sm leading-relaxed">
                                Dedicated to the art of coffee since 1924. We source, roast, and brew with passion and precision.
                            </p>
                        </div>
                        <div className="flex flex-col gap-4">
                            <h4 className="font-bold text-lg">Visit Us</h4>
                            <address className="not-italic text-[#b89da2] text-sm leading-relaxed">
                                124 Vintage Avenue<br />
                                Portland, OR 97205<br />
                                (503) 555-0124
                            </address>
                        </div>
                        <div className="flex flex-col gap-4">
                            <h4 className="font-bold text-lg">Hours</h4>
                            <div className="text-[#b89da2] text-sm leading-relaxed">
                                <div className="flex justify-between max-w-[200px] mx-auto md:mx-0">
                                    <span>Mon - Fri</span>
                                    <span>7am - 8pm</span>
                                </div>
                                <div className="flex justify-between max-w-[200px] mx-auto md:mx-0">
                                    <span>Sat - Sun</span>
                                    <span>8am - 9pm</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="max-w-[960px] mx-auto mt-12 pt-8 border-t border-[#38292b] flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-[#b89da2]">
                        <p>© 2024 The Curated Menu. All rights reserved.</p>
                        <div className="flex gap-6">
                            <Link className="hover:text-white transition-colors" to="#">Privacy</Link>
                            <Link className="hover:text-white transition-colors" to="#">Terms</Link>
                            <Link className="hover:text-white transition-colors" to="#">Instagram</Link>
                        </div>
                    </div>
                </footer>
            </div>
        </div>
    )
}
