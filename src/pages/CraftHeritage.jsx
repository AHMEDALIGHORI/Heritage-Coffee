


import { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useMobileMenu } from '../context/MobileMenuContext';
import MagneticButton from '../components/MagneticButton';

gsap.registerPlugin(ScrollTrigger);

export default function CraftHeritage() {
    const { openMenu } = useMobileMenu();
    const mainRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Intro Animation
            gsap.from('.intro-content', {
                y: 50,
                opacity: 0,
                duration: 1.2,
                ease: 'power3.out',
                delay: 0.2
            });

            // "The First Harvest" Image Break
            gsap.from('.image-break-1', {
                scrollTrigger: {
                    trigger: '.image-break-1',
                    start: 'top 85%',
                },
                scale: 0.95,
                opacity: 0,
                duration: 1,
                ease: 'power2.out'
            });

            // Roast Section
            gsap.from('.roast-content', {
                scrollTrigger: {
                    trigger: '.roast-content',
                    start: 'top 80%',
                },
                x: -30,
                opacity: 0,
                duration: 1,
                ease: 'power2.out'
            });

            // Quote
            gsap.from('.quote-section', {
                scrollTrigger: {
                    trigger: '.quote-section',
                    start: 'top 75%',
                },
                y: 30,
                opacity: 0,
                duration: 1,
                ease: 'power2.out'
            });

            // Sustainability
            gsap.from('.sustain-content', {
                scrollTrigger: {
                    trigger: '.sustain-content',
                    start: 'top 80%',
                },
                y: 40,
                opacity: 0,
                duration: 1,
                ease: 'power2.out'
            });

        }, mainRef);
        return () => ctx.revert();
    }, []);

    return (
        <div ref={mainRef} className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 font-display antialiased overflow-x-hidden">
            {/* Subtle Grain Overlay */}
            <div className="fixed inset-0 pointer-events-none z-50 bg-grain opacity-20 mix-blend-overlay"></div>
            <div className="relative flex min-h-screen w-full flex-col group/design-root">
                {/* Navigation */}
                <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-background-dark/80 border-b border-[#38292b]">
                    <div className="layout-container flex h-full grow flex-col max-w-[1440px] mx-auto">
                        <div className="flex items-center justify-between whitespace-nowrap px-6 lg:px-10 py-4">
                            <div className="flex items-center gap-4 text-white">
                                <div className="size-6 text-primary">
                                    <span className="material-symbols-outlined">coffee</span>
                                </div>
                                <h2 className="text-white text-xl font-bold leading-tight tracking-tight italic">Heritage Coffee Co.</h2>
                            </div>
                            <div className="hidden lg:flex flex-1 justify-center gap-8">
                                <nav className="flex items-center gap-8">
                                    <Link className="text-white/80 hover:text-primary transition-colors text-base font-medium leading-normal" to="/shop">Shop</Link>
                                    <Link className="text-white/80 hover:text-primary transition-colors text-base font-medium leading-normal" to="#">Subscription</Link>
                                    <Link className="text-white/80 hover:text-primary transition-colors text-base font-medium leading-normal" to="#">Wholesale</Link>
                                    <Link className="text-white text-base font-bold italic leading-normal border-b border-primary" to="#">Journal</Link>
                                </nav>
                            </div>
                            <div className="flex items-center gap-4">
                                <Link className="text-white/80 hover:text-white text-sm font-medium leading-normal hidden sm:block" to="#">Login</Link>
                                <Link to="/cart" className="flex cursor-pointer items-center justify-center overflow-hidden rounded-full h-10 px-6 bg-primary hover:bg-red-700 transition-colors text-white text-sm font-bold leading-normal tracking-wide shadow-lg shadow-red-900/20">
                                    <span>Cart (0)</span>
                                </Link>
                                <button className="lg:hidden text-white" onClick={openMenu}>
                                    <span className="material-symbols-outlined">menu</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </header>
                {/* Main Content Layout */}
                <main className="flex flex-col lg:flex-row flex-1">
                    {/* Sticky Image / Left Panel */}
                    <aside className="relative h-[50vh] lg:h-[calc(100vh-73px)] lg:w-5/12 lg:sticky lg:top-[73px] overflow-hidden border-b lg:border-b-0 lg:border-r border-[#38292b]">
                        <div className="absolute inset-0 bg-cover bg-center sepia-filter scale-105" data-alt="Close up of coffee beans in a vintage grinder" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBcLudXf08j_Sl_EHxckF7pd6NQYzjXpjiGSRPVw4d8jPmS2pMoSpjEfN1FPtulEv5vXWKazRXuP19M2kJrqZsBpUQJhvWcWaFw0rZUPuZxFwQkK9SGISDJI3SmmDFlttpq-eiS4InpDS2Kn69VnBqY0iVG8ZJsQ-c3ZM-41ho-keoGA3M7J_9Uf6UNleRHN1YkrVVsTtEtguefFr5xyxmWI5wbWYYxgI25avXjoJz6sF7eRyFAammP_bgQKs6DaIAg0zUvN0nnFec')" }}></div>
                        <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-background-dark/80"></div>
                        <div className="absolute bottom-8 left-8 right-8 text-white z-10">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-black/40 backdrop-blur-sm mb-4">
                                <span className="material-symbols-outlined text-primary text-sm">history_edu</span>
                                <span className="text-xs font-medium tracking-widest uppercase">Archival Footage</span>
                            </div>
                            <h2 className="text-4xl lg:text-5xl font-bold italic leading-none mb-2">The Art of<br />Patience</h2>
                            <p className="text-white/70 text-sm max-w-md font-sans">Photographed in 1928, Sierra Maestra.</p>
                        </div>
                    </aside>
                    {/* Scrollable Text / Right Panel */}
                    <section className="flex-1 bg-background-dark relative">
                        <div className="max-w-2xl mx-auto px-6 py-16 lg:py-24 flex flex-col gap-24">
                            {/* Intro Section */}
                            <article className="relative">
                                <div className="absolute -left-4 lg:-left-12 top-0 h-full w-[1px] bg-gradient-to-b from-primary/0 via-primary/50 to-primary/0"></div>
                                <span className="absolute -left-[21px] lg:-left-[53px] top-0 flex items-center justify-center size-3 rounded-full bg-primary ring-4 ring-background-dark"></span>
                                <div className="flex flex-col gap-6">
                                    <span className="text-primary font-bold tracking-widest uppercase text-xs">Est. 1924</span>
                                    <h1 className="text-5xl lg:text-7xl font-display italic font-medium text-white leading-[0.9]">
                                        From Soil <br />to Soul
                                    </h1>
                                    <div className="prose prose-invert prose-lg text-white/80 font-display intro-content">
                                        <p className="drop-cap text-lg leading-relaxed">
                                            Our journey began on the misty slopes of the Sierra Maestra, where three generations have cultivated more than just coffee—we cultivate a legacy. In an era obsessed with speed, we chose to slow down.
                                        </p>
                                        <p className="text-lg leading-relaxed mt-4">
                                            Every bean tells the story of the soil it grew in, the hands that picked it, and the fire that transformed it. We believe that true quality cannot be rushed, automated, or compromised.
                                        </p>
                                    </div>
                                </div>
                            </article>
                            {/* Image Breaker 1 */}
                            <div className="image-break-1 w-full aspect-[16/9] rounded-lg overflow-hidden relative group border border-[#38292b] shadow-2xl" data-scroll data-scroll-speed="0.2">
                                <div className="absolute inset-0 bg-cover bg-center sepia-filter transition-transform duration-700 group-hover:scale-105" data-alt="Hands holding fresh coffee cherries" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuB6hbX8yU4vkZ9kT8fZcKEIq4Tyda5CmXxzyL-RcnrZST8ZBPNURXqpvtq-KdUUB7k_S47GhSoAJtZjtj28mNuWNxi7JJex6WpNbY6MC3HPl36hZ96F-NnNPdrLrO5Bny0PmVLgd1EV6FkGX4wH0XVPzEsMvr07bhx_mapEtlMZiE2G72vr-ymSEXxzZnLnKENtXnZv5cRJauZSL4EyfdkgUTFNPvi9hpKe1Nt0pKNoSq4zrf6PXLyEIqVuVY0r84o_pcIF0Ax3CLk')" }}></div>
                                <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded text-xs text-white/90 border border-white/10">
                                    Fig 1. The First Harvest
                                </div>
                            </div>
                            {/* The Roast Section */}
                            <article className="relative roast-content">
                                <div className="absolute -left-4 lg:-left-12 top-0 h-full w-[1px] bg-gradient-to-b from-primary/0 via-primary/50 to-primary/0"></div>
                                <span className="absolute -left-[21px] lg:-left-[53px] top-24 flex items-center justify-center size-3 rounded-full bg-[#38292b] ring-4 ring-background-dark"></span>
                                <div className="flex flex-col gap-8">
                                    <div className="flex items-center gap-4">
                                        <span className="material-symbols-outlined text-primary text-3xl">local_fire_department</span>
                                        <h2 className="text-4xl font-display italic text-white">Preserving the Craft</h2>
                                    </div>
                                    <div className="bg-paper border border-[#38292b] p-8 rounded-xl relative overflow-hidden">
                                        <div className="absolute top-0 right-0 p-4 opacity-10">
                                            <span className="material-symbols-outlined text-9xl text-white">coffee_maker</span>
                                        </div>
                                        <h3 className="text-xl font-bold text-white mb-4">The Roasting Decree</h3>
                                        <p className="text-white/70 italic mb-6">"We roast by sight, sound, and smell, honoring methods passed down through a century of artisan roasters."</p>
                                        <ul className="space-y-4">
                                            <li className="flex items-start gap-3">
                                                <span className="material-symbols-outlined text-primary text-sm mt-1">check_circle</span>
                                                <span className="text-white/80">Small batch roasting (15kg max)</span>
                                            </li>
                                            <li className="flex items-start gap-3">
                                                <span className="material-symbols-outlined text-primary text-sm mt-1">check_circle</span>
                                                <span className="text-white/80">Sensory analysis, no automation</span>
                                            </li>
                                            <li className="flex items-start gap-3">
                                                <span className="material-symbols-outlined text-primary text-sm mt-1">check_circle</span>
                                                <span className="text-white/80">Daily cupping for quality assurance</span>
                                            </li>
                                        </ul>
                                    </div>
                                    <p className="text-lg leading-relaxed text-white/80">
                                        In an age of automation, we choose intuition. The crack of the bean, the shift in aroma from grassy to toasted bread—these are the indicators our master roasters rely on. It is an imperfect art, pursued with perfect dedication.
                                    </p>
                                </div>
                            </article>
                            {/* Quote Break */}
                            <div className="py-12 flex justify-center quote-section">
                                <div className="text-center max-w-lg relative">
                                    <span className="material-symbols-outlined text-primary/20 text-6xl absolute -top-8 -left-8 rotate-12">format_quote</span>
                                    <p className="text-2xl lg:text-3xl font-serif italic text-white leading-tight">
                                        "Coffee is not a beverage. It is a moment of pause, a ritual of connection, and a bridge to the past."
                                    </p>
                                    <div className="mt-6 flex items-center justify-center gap-3">
                                        <div className="h-[1px] w-12 bg-primary"></div>
                                        <span class="text-sm font-bold uppercase tracking-widest text-white/60">Elena Valdes, Founder</span>
                                        <div className="h-[1px] w-12 bg-primary"></div>
                                    </div>
                                </div>
                            </div>
                            {/* Sustainability Section */}
                            <article className="relative pb-12 sustain-content">
                                <div className="absolute -left-4 lg:-left-12 top-0 h-32 w-[1px] bg-gradient-to-b from-primary/50 to-primary/0"></div>
                                <span className="absolute -left-[21px] lg:-left-[53px] top-0 flex items-center justify-center size-3 rounded-full bg-[#38292b] ring-4 ring-background-dark"></span>
                                <div className="flex flex-col gap-6">
                                    <div className="flex items-center gap-4">
                                        <span className="material-symbols-outlined text-primary text-3xl">forest</span>
                                        <h2 className="text-4xl font-display italic text-white">Stewardship of the Land</h2>
                                    </div>
                                    <p className="text-lg leading-relaxed text-white/80">
                                        We do not inherit the earth from our ancestors; we borrow it from our children. Our shade-grown methods preserve the biodiversity of the cloud forest, ensuring that the songbirds return year after year, just as we do.
                                    </p>
                                    {/* Badges Grid */}
                                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-4">
                                        <div className="flex flex-col items-center gap-2 p-4 rounded-lg bg-white/5 border border-white/10 hover:border-primary/50 transition-colors group cursor-pointer">
                                            <span className="material-symbols-outlined text-white/60 group-hover:text-primary transition-colors">eco</span>
                                            <span className="text-xs text-center font-bold text-white/80">Organic</span>
                                        </div>
                                        <div className="flex flex-col items-center gap-2 p-4 rounded-lg bg-white/5 border border-white/10 hover:border-primary/50 transition-colors group cursor-pointer">
                                            <span className="material-symbols-outlined text-white/60 group-hover:text-primary transition-colors">handshake</span>
                                            <span className="text-xs text-center font-bold text-white/80">Fair Trade</span>
                                        </div>
                                        <div className="flex flex-col items-center gap-2 p-4 rounded-lg bg-white/5 border border-white/10 hover:border-primary/50 transition-colors group cursor-pointer">
                                            <span className="material-symbols-outlined text-white/60 group-hover:text-primary transition-colors">water_drop</span>
                                            <span className="text-xs text-center font-bold text-white/80">Water Smart</span>
                                        </div>
                                        <div className="flex flex-col items-center gap-2 p-4 rounded-lg bg-white/5 border border-white/10 hover:border-primary/50 transition-colors group cursor-pointer">
                                            <span className="material-symbols-outlined text-white/60 group-hover:text-primary transition-colors">verified</span>
                                            <span className="text-xs text-center font-bold text-white/80">Certified</span>
                                        </div>
                                    </div>
                                </div>
                            </article>
                            {/* CTA Footer Card */}
                            <div className="mt-8 border-t border-[#38292b] pt-16">
                                <div className="bg-[#231e1e] border border-[#38292b] rounded-2xl p-8 lg:p-12 flex flex-col items-center text-center gap-6 shadow-2xl relative overflow-hidden group">
                                    {/* Background decoration */}
                                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
                                    <div className="absolute -top-12 -right-12 w-32 h-32 bg-primary/20 blur-3xl rounded-full group-hover:bg-primary/30 transition-all"></div>
                                    <span className="text-primary font-bold tracking-[0.2em] uppercase text-xs z-10">An Invitation</span>
                                    <h2 className="text-3xl lg:text-5xl font-display italic text-white z-10">Taste the History</h2>
                                    <p className="text-white/60 max-w-md z-10">Experience the flavor profile that has been perfected over 100 years. Join our subscription or order a tasting flight today.</p>
                                    <div className="flex flex-col sm:flex-row gap-4 w-full justify-center z-10 mt-4">
                                        <MagneticButton>
                                            <Link to="/shop" className="flex items-center justify-center gap-2 h-12 px-8 bg-primary hover:bg-red-700 text-white rounded-lg font-bold tracking-wide transition-all shadow-lg shadow-red-900/30">
                                                <span>Shop Coffees</span>
                                                <span className="material-symbols-outlined text-sm">arrow_forward</span>
                                            </Link>
                                        </MagneticButton>
                                        <MagneticButton>
                                            <Link to="#" className="flex items-center justify-center gap-2 h-12 px-8 bg-transparent border border-white/20 hover:border-white text-white rounded-lg font-bold tracking-wide transition-all">
                                                <span>View Journal</span>
                                            </Link>
                                        </MagneticButton>
                                    </div>
                                </div>
                            </div>
                            {/* Footer Simple */}
                            <footer className="flex flex-col sm:flex-row justify-between items-center text-white/40 text-sm gap-4 pt-8 pb-4 border-t border-white/5">
                                <p>© 1924-2023 Heritage Coffee Co.</p>
                                <div className="flex gap-6">
                                    <a className="hover:text-primary" href="#">Instagram</a>
                                    <a className="hover:text-primary" href="#">Twitter</a>
                                    <a className="hover:text-primary" href="#">Email</a>
                                </div>
                            </footer>
                        </div>
                    </section>
                </main>
            </div>
        </div>
    )
}
