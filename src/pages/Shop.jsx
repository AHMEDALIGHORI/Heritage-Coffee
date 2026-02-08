
import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useMobileMenu } from '../context/MobileMenuContext';
import MagneticButton from '../components/MagneticButton';

gsap.registerPlugin(ScrollTrigger);

export default function Shop() {
    const { openMenu } = useMobileMenu();
    const mainRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Hero Animation
            gsap.from('.hero-content', {
                y: 50,
                opacity: 0,
                duration: 1,
                ease: 'power3.out',
                delay: 0.2
            });

            gsap.from('.hero-image', {
                scale: 0.95,
                opacity: 0,
                duration: 1.2,
                ease: 'power3.out',
                delay: 0.4
            });

            // Product Stagger
            gsap.from('.product-card', {
                scrollTrigger: {
                    trigger: '.product-grid',
                    start: 'top 80%',
                },
                y: 30,
                opacity: 0,
                duration: 0.8,
                stagger: 0.05,
                ease: 'power2.out'
            });

        }, mainRef);
        return () => ctx.revert();
    }, []);

    return (
        <div ref={mainRef} className="bg-shop-bg-light dark:bg-shop-bg-dark text-shop-text-main dark:text-white font-display overflow-x-hidden transition-colors duration-300">
            <div className="relative flex h-auto min-h-screen w-full flex-col">
                {/* Top Navigation */}
                <header className="sticky top-0 z-50 bg-shop-bg-light/95 dark:bg-shop-bg-dark/95 backdrop-blur-sm border-b border-[#e5e2db] dark:border-[#3a352a] px-6 py-4 transition-colors duration-300">
                    <div className="max-w-[1200px] mx-auto flex items-center justify-between">
                        {/* Logo Area */}
                        <div className="flex items-center gap-3">
                            <div className="text-shop-primary">
                                <span className="material-symbols-outlined text-3xl">coffee_maker</span>
                            </div>
                            <Link className="text-2xl font-bold tracking-tight text-shop-text-main dark:text-white hover:opacity-80 transition-opacity" to="/">
                                Artisanal Coffee Co.
                            </Link>
                        </div>
                        {/* Desktop Nav */}
                        <nav className="hidden md:flex items-center gap-8">
                            <Link className="text-base font-medium text-shop-text-main dark:text-gray-200 hover:text-shop-primary transition-colors" to="/shop">Shop</Link>
                            <Link className="text-base font-medium text-shop-text-main dark:text-gray-200 hover:text-shop-primary transition-colors" to="/story">Origins</Link>
                            <Link className="text-base font-medium text-shop-text-main dark:text-gray-200 hover:text-shop-primary transition-colors" to="/brewing-guide">Brewing Guides</Link>
                            <Link className="text-base font-medium text-shop-text-main dark:text-gray-200 hover:text-shop-primary transition-colors" to="#">Subscribe</Link>
                        </nav>
                        {/* Actions */}
                        <div className="flex items-center gap-4">
                            <button className="hidden md:flex items-center justify-center p-2 text-shop-text-main dark:text-white hover:text-shop-primary transition-colors">
                                <span className="material-symbols-outlined">search</span>
                            </button>
                            <Link to="/cart" className="hidden md:flex items-center justify-center p-2 text-shop-text-main dark:text-white hover:text-shop-primary transition-colors relative group">
                                <span className="material-symbols-outlined">shopping_bag</span>
                                <span className="absolute top-1 right-0 flex h-4 w-4 items-center justify-center rounded-full bg-shop-primary text-[10px] font-bold text-shop-text-main">2</span>
                            </Link>
                            <button className="md:hidden p-2 text-shop-text-main dark:text-white" onClick={openMenu}>
                                <span className="material-symbols-outlined">menu</span>
                            </button>
                            <Link className="hidden sm:inline-flex items-center justify-center h-10 px-5 rounded-lg bg-shop-primary hover:bg-shop-primary/90 text-shop-text-main text-sm font-bold transition-colors" to="/contact">
                                Log In
                            </Link>
                        </div>
                    </div>
                </header>
                {/* Main Content Wrapper */}
                <main className="flex-grow">
                    {/* Hero Section */}
                    <section className="relative w-full py-16 md:py-24 px-6">
                        <div className="max-w-[1200px] mx-auto grid md:grid-cols-2 gap-12 items-center">
                            <div className="order-2 md:order-1 flex flex-col gap-6 text-center md:text-left hero-content">
                                <div className="inline-flex items-center justify-center md:justify-start gap-2 text-shop-primary font-medium tracking-wide uppercase text-sm">
                                    <span className="w-8 h-[1px] bg-shop-primary"></span>
                                    Est. 1920
                                </div>
                                <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold leading-[1.1] text-shop-text-main dark:text-white">
                                    The Heritage Roast Collection
                                </h1>
                                <p className="text-lg md:text-xl text-shop-text-subtle dark:text-gray-300 font-sans font-light max-w-lg mx-auto md:mx-0">
                                    Purveyors of fine beans & timeless brewing equipment. Experience the ritual of coffee in its purest form.
                                </p>
                                <div className="pt-4 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                                    <MagneticButton>
                                        <button className="h-12 px-8 rounded-lg bg-shop-text-main dark:bg-white text-white dark:text-shop-text-main font-bold hover:bg-shop-text-main/90 dark:hover:bg-gray-100 transition-colors shadow-lg">
                                            Shop Collection
                                        </button>
                                    </MagneticButton>
                                    <MagneticButton>
                                        <button className="h-12 px-8 rounded-lg border border-shop-text-main dark:border-white text-shop-text-main dark:text-white font-medium hover:bg-shop-text-main/5 dark:hover:bg-white/10 transition-colors">
                                            View Lookbook
                                        </button>
                                    </MagneticButton>
                                </div>
                            </div>
                            <div className="order-1 md:order-2 relative group hero-image">
                                <div className="relative overflow-hidden rounded-xl aspect-[4/5] shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-500 ease-out">
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-10"></div>
                                    <div className="absolute bottom-0 left-0 p-8 z-20 text-white">
                                        <p className="font-display italic text-2xl">"Coffee is a language in itself."</p>
                                        <p className="text-sm font-sans mt-2 opacity-80">— Jackie Chan</p>
                                    </div>
                                    <img alt="Pour over coffee being brewed with steam rising" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" data-alt="Close up of pour over coffee brewing process" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCoZ-gv7qSDKKgDsbkGx5PdpFZd15Q2RuqJgSu4j3f_hzd3gMd_24rUen2ujoSoOgaC8MSYsKTUoS-trXK1QCkshEC2WNzLXy8ecOxX6knKBJILwmMjCjZhS91bLrP1Y3SSVleVN4bNuefOamsN85gz2iu5L0tHSyzLGSOpD2DfvCu8YCuT0AaVxrycBUOFjtO4IQ-NOHxUgCgAYmil0MvQGTv6bbBbh-SNRJo7nWUxbVzn5bt8FL9jMHdgMkvKiR35GeCcFb4ruBE" data-scroll data-scroll-speed="-0.2" />
                                </div>
                                {/* Decorative element */}
                                <div className="absolute -z-10 top-10 -right-6 w-full h-full border-2 border-shop-primary/30 rounded-xl"></div>
                            </div>
                        </div>
                    </section>
                    {/* Shop Section */}
                    <section className="max-w-[1200px] mx-auto px-6 pb-24">
                        {/* Filters Header */}
                        <div className="flex flex-col md:flex-row justify-between items-end md:items-center border-b border-[#e5e2db] dark:border-[#3a352a] pb-4 mb-10 gap-6">
                            <div>
                                <h2 className="text-3xl font-bold text-shop-text-main dark:text-white mb-2">Our Provisions</h2>
                                <p className="text-shop-text-subtle dark:text-gray-400 font-sans text-sm">Curated for the discerning palate.</p>
                            </div>
                            <div className="flex flex-wrap gap-2 md:gap-4">
                                <button className="px-4 py-2 rounded-lg bg-shop-text-main text-white text-sm font-medium transition-colors shadow-sm">
                                    All Products
                                </button>
                                <button className="px-4 py-2 rounded-lg bg-transparent hover:bg-[#e5e2db] dark:hover:bg-[#3a352a] text-shop-text-main dark:text-gray-300 text-sm font-medium transition-colors">
                                    Whole Bean
                                </button>
                                <button className="px-4 py-2 rounded-lg bg-transparent hover:bg-[#e5e2db] dark:hover:bg-[#3a352a] text-shop-text-main dark:text-gray-300 text-sm font-medium transition-colors">
                                    Ground
                                </button>
                                <button className="px-4 py-2 rounded-lg bg-transparent hover:bg-[#e5e2db] dark:hover:bg-[#3a352a] text-shop-text-main dark:text-gray-300 text-sm font-medium transition-colors">
                                    Brewing Gear
                                </button>
                                <button className="px-4 py-2 rounded-lg bg-transparent hover:bg-[#e5e2db] dark:hover:bg-[#3a352a] text-shop-text-main dark:text-gray-300 text-sm font-medium transition-colors">
                                    Merchandise
                                </button>
                            </div>
                        </div>
                        {/* Product Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10 product-grid">
                            {/* Product Card 1 */}
                            <div className="group flex flex-col gap-3 product-card">
                                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg bg-gray-100 dark:bg-[#2a261a]">
                                    <img alt="Bag of Ethiopian coffee beans on a wooden table" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" data-alt="Brown paper coffee bag with artisanal label" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCHWWVSvsyy9b-AproI9QxDr_OpDE9xk8AzMCj_05h8OsfUYsPR_BAeyWp8d_T9lc9k6epHYnDtFEkP7S0ndepV9YPjiAlsJyvOj2QLTOXXXedX3k-fPawh8P0S3kpuHK2wXuRclVwux7XFepq9QhGMRyfK1OZDRe9uqajPeLTM3k2JjUq0bMgz5WeZy32S2bYr_HXqTc7EuJQLaQ7dNEehPWFp6UZrzroshWIiTqj8g9g4JhU8HyKPybJJnWXDob5mIkeSJhPqPus" />
                                    {/* Badge */}
                                    <div className="absolute top-3 left-3 bg-white/90 dark:bg-black/70 backdrop-blur-sm px-2 py-1 text-xs font-bold uppercase tracking-wider text-shop-text-main dark:text-white rounded">
                                        Best Seller
                                    </div>
                                    {/* Quick Actions Overlay */}
                                    <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out flex justify-center pb-6 bg-gradient-to-t from-black/50 to-transparent">
                                        <Link to="/product-details" className="bg-white text-shop-text-main hover:bg-shop-primary hover:text-shop-text-main shadow-lg h-10 px-6 rounded-full text-sm font-bold flex items-center gap-2 transition-colors">
                                            <span className="material-symbols-outlined text-[18px]">visibility</span>
                                            Quick View
                                        </Link>
                                    </div>
                                </div>
                                <div className="flex flex-col gap-1">
                                    <h3 className="text-lg font-bold text-shop-text-main dark:text-white group-hover:text-shop-primary transition-colors">Ethiopian Yirgacheffe</h3>
                                    <div className="flex items-center justify-between">
                                        <p className="text-shop-text-subtle dark:text-gray-400 font-sans text-sm">Light Roast • Floral Notes</p>
                                        <span className="font-bold text-shop-text-main dark:text-white">$24.00</span>
                                    </div>
                                </div>
                            </div>
                            {/* Product Card 2 */}
                            <div className="group flex flex-col gap-3 product-card">
                                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg bg-gray-100 dark:bg-[#2a261a]">
                                    <img alt="Copper kettle on stove" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" data-alt="Shiny copper gooseneck kettle" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDe6rOyEDn1v5s_OzhxUZTTeCIz22s8jrkQDUsjHeLdFmr7GLrUtRwItD9O3c78u8Yq0VbcN6SxnYKI4axOPOzjzvD2kUmjI3-niaKc0l97F4E29PMV9UCMkw5b20LNqPsoppBDnKeQqw6edqhM46M18dihcK825BqRXk1HW0Gr_fg14GOZeNCln5_9SP0S2ION77Of00W3psua8JaC1gRah8DXkPfkDcY4BI72gOA_BDl93YCLK1aQWpRQYQudxxnTwYB02QoLLQ4" />
                                    {/* Quick Actions Overlay */}
                                    <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out flex justify-center pb-6 bg-gradient-to-t from-black/50 to-transparent">
                                        <Link to="/product-details" className="bg-white text-shop-text-main hover:bg-shop-primary hover:text-shop-text-main shadow-lg h-10 px-6 rounded-full text-sm font-bold flex items-center gap-2 transition-colors">
                                            <span className="material-symbols-outlined text-[18px]">visibility</span>
                                            Quick View
                                        </Link>
                                    </div>
                                </div>
                                <div className="flex flex-col gap-1">
                                    <h3 className="text-lg font-bold text-shop-text-main dark:text-white group-hover:text-shop-primary transition-colors">Vintage Copper Kettle</h3>
                                    <div className="flex items-center justify-between">
                                        <p className="text-shop-text-subtle dark:text-gray-400 font-sans text-sm">Precision Pour • 1.2L</p>
                                        <span className="font-bold text-shop-text-main dark:text-white">$85.00</span>
                                    </div>
                                </div>
                            </div>
                            {/* Product Card 3 */}
                            <div className="group flex flex-col gap-3 product-card">
                                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg bg-gray-100 dark:bg-[#2a261a]">
                                    <img alt="Classic wooden manual coffee grinder" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" data-alt="Wooden manual burr grinder with metal handle" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAVv0dMglAWRtZuN9mxsbX0-g122Ii0VkyY_TaCM5uCekKY4Oxs-qjGCTzz_qySbYroW8qNt43xtR2-6nU4-G8zjJY8qFyh8RBlHcMnv11snfnR2q1CPT_2FmsHtDKzgZPuPqfkNzL6eHr3iC37_d3OUBbKyidffAVMwr3ms6xIWkeykz0ibo9o6GRzNFjHNhVdlHienv63zJqIhbAMXA8fEDFQI5JnshpCiCO0P-DfMFnWQ6Lm3B5cWTTl59lHg4U8kFMTCxKIjhc" />
                                    {/* Quick Actions Overlay */}
                                    <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out flex justify-center pb-6 bg-gradient-to-t from-black/50 to-transparent">
                                        <button className="bg-white text-shop-text-main hover:bg-shop-primary hover:text-shop-text-main shadow-lg h-10 px-6 rounded-full text-sm font-bold flex items-center gap-2 transition-colors">
                                            <span className="material-symbols-outlined text-[18px]">visibility</span>
                                            Quick View
                                        </button>
                                    </div>
                                </div>
                                <div className="flex flex-col gap-1">
                                    <h3 className="text-lg font-bold text-shop-text-main dark:text-white group-hover:text-shop-primary transition-colors">Classic Burr Grinder</h3>
                                    <div className="flex items-center justify-between">
                                        <p className="text-shop-text-subtle dark:text-gray-400 font-sans text-sm">Walnut Wood • Ceramic Burr</p>
                                        <span className="font-bold text-shop-text-main dark:text-white">$120.00</span>
                                    </div>
                                </div>
                            </div>
                            {/* Product Card 4 */}
                            <div className="group flex flex-col gap-3 product-card">
                                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg bg-gray-100 dark:bg-[#2a261a]">
                                    <img alt="Dark roasted espresso beans in a scoop" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" data-alt="Heap of dark roasted coffee beans" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDj1fRu3bum5gAjHIBHqE8RmSX1z4DZnST_shSGl4teV3AnXx3qSuNgxY8CPyFMPcf7YCietzoQIoGQb0flId3Ehu8E33vOjdftH37R0GnNAITZZ68Ac5X2SNVwqJ3M7uPgQe0ee7trcyBGVcKPxE3w1nAUvzVnzp-gTHwpM0DmqADprCmaDx-LJV3s3hRJfvhnFBxkAzywZtOIZZY9W7S7NdsjKocnfv0wQMxD_PbWNqJ5YajAweg0zkmpIHYXMfLDp5I-Ki0pIcI" />
                                    {/* Badge */}
                                    <div className="absolute top-3 left-3 bg-shop-primary text-shop-text-main px-2 py-1 text-xs font-bold uppercase tracking-wider rounded">
                                        New Arrival
                                    </div>
                                    {/* Quick Actions Overlay */}
                                    <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out flex justify-center pb-6 bg-gradient-to-t from-black/50 to-transparent">
                                        <button className="bg-white text-shop-text-main hover:bg-shop-primary hover:text-shop-text-main shadow-lg h-10 px-6 rounded-full text-sm font-bold flex items-center gap-2 transition-colors">
                                            <span className="material-symbols-outlined text-[18px]">visibility</span>
                                            Quick View
                                        </button>
                                    </div>
                                </div>
                                <div className="flex flex-col gap-1">
                                    <h3 className="text-lg font-bold text-shop-text-main dark:text-white group-hover:text-shop-primary transition-colors">House Espresso Blend</h3>
                                    <div className="flex items-center justify-between">
                                        <p className="text-shop-text-subtle dark:text-gray-400 font-sans text-sm">Dark Roast • Cocoa Notes</p>
                                        <span className="font-bold text-shop-text-main dark:text-white">$22.00</span>
                                    </div>
                                </div>
                            </div>
                            {/* Product Card 5 */}
                            <div className="group flex flex-col gap-3 product-card">
                                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg bg-gray-100 dark:bg-[#2a261a]">
                                    <img alt="Glass chemex coffee maker on table" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" data-alt="Glass pour over coffee maker with wood collar" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDBJ1w7YaSlc3mOxGPeXG8TOXODA6RE1dYi2NR4whgoKWV_PoLBajiKPPUbzuRW6ChtMDWTIUSZLhMcxuTuNIO2g1SO26cYZs9uBrUX83wpZwzEOFmt-gR0JgqDTfPixicw4qX5YTwArhako6kdy3le-WjiCGi_40T2E6tnf7teUg4dTEg6uZ693xbmaY0ak29uKQXlgXSaouTG2l2JVNlZg6d4dMDbv7_f9TPAd5nEKUJL3rf1u8ACdVlJ8kl7fPtHSZxf1gS8VAo" />
                                    <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out flex justify-center pb-6 bg-gradient-to-t from-black/50 to-transparent">
                                        <button className="bg-white text-shop-text-main hover:bg-shop-primary hover:text-shop-text-main shadow-lg h-10 px-6 rounded-full text-sm font-bold flex items-center gap-2 transition-colors">
                                            <span className="material-symbols-outlined text-[18px]">visibility</span>
                                            Quick View
                                        </button>
                                    </div>
                                </div>
                                <div className="flex flex-col gap-1">
                                    <h3 className="text-lg font-bold text-shop-text-main dark:text-white group-hover:text-shop-primary transition-colors">Artisan Glass Brewer</h3>
                                    <div className="flex items-center justify-between">
                                        <p className="text-shop-text-subtle dark:text-gray-400 font-sans text-sm">Borosilicate • 6 Cup</p>
                                        <span className="font-bold text-shop-text-main dark:text-white">$48.00</span>
                                    </div>
                                </div>
                            </div>
                            {/* Product Card 6 */}
                            <div className="group flex flex-col gap-3 product-card">
                                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg bg-gray-100 dark:bg-[#2a261a]">
                                    <img alt="Two ceramic coffee mugs" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" data-alt="Minimalist ceramic mug set" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAwtavXLGdZtmGFmQp89OQfCsuI69VVSocQtPXzzba06HQb_RrznsBRaXpLJElLbh5hJ3RsKczHJ_IWPOP2mm-39c6wjMWiOS7mDYQDfM4d17hTczW-C89Yky7WVKLM_rGPRvscqaQYSN4JyTLKOWbubp6s8djIAGqvGhow3sqRx1nhUkbU1xgvRQ9dHPb5Vd3tDq-wuAVq6Xti9SbFGrBPVOVDIxwnlYikZjgjgUtCfkSFg5QobNpvT2_DLU9J8aGzb90rNBE_LL0" />
                                    <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out flex justify-center pb-6 bg-gradient-to-t from-black/50 to-transparent">
                                        <button className="bg-white text-shop-text-main hover:bg-shop-primary hover:text-shop-text-main shadow-lg h-10 px-6 rounded-full text-sm font-bold flex items-center gap-2 transition-colors">
                                            <span className="material-symbols-outlined text-[18px]">visibility</span>
                                            Quick View
                                        </button>
                                    </div>
                                </div>
                                <div className="flex flex-col gap-1">
                                    <h3 className="text-lg font-bold text-shop-text-main dark:text-white group-hover:text-shop-primary transition-colors">Minimalist Ceramic Set</h3>
                                    <div className="flex items-center justify-between">
                                        <p className="text-shop-text-subtle dark:text-gray-400 font-sans text-sm">Set of 2 • Stone Grey</p>
                                        <span className="font-bold text-shop-text-main dark:text-white">$36.00</span>
                                    </div>
                                </div>
                            </div>
                            {/* Product Card 7 */}
                            <div className="group flex flex-col gap-3 product-card">
                                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg bg-gray-100 dark:bg-[#2a261a]">
                                    <img alt="French press coffee maker" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" data-alt="Stainless steel french press" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBGZ4ClbfJmd8Rb5dHQyUxf4u5Nuv89urowrJxvv4UM2sh6QBZziB4rBxyJj1dd-6N7vQCd7TdhGMhgP1vElpWkRutZn7PkRbdsDHXhtSapzxxP5Cv5hpnaXOYTt9x_8Q3UkYFRFzs7-K8XfytMtfrIK9DsV2YULCeIoXQRMz3Cy9Fpi4wygsQlgvZzSjzw8UYggcRdRi0cQvw17oOipk2XY_cWzHNJtUfd5Xlc8D5vhkXx_a_lmj1ZIVdfoeeidH-6ECGg1ENai_c" />
                                    <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out flex justify-center pb-6 bg-gradient-to-t from-black/50 to-transparent">
                                        <button className="bg-white text-shop-text-main hover:bg-shop-primary hover:text-shop-text-main shadow-lg h-10 px-6 rounded-full text-sm font-bold flex items-center gap-2 transition-colors">
                                            <span className="material-symbols-outlined text-[18px]">visibility</span>
                                            Quick View
                                        </button>
                                    </div>
                                </div>
                                <div className="flex flex-col gap-1">
                                    <h3 className="text-lg font-bold text-shop-text-main dark:text-white group-hover:text-shop-primary transition-colors">Heritage French Press</h3>
                                    <div className="flex items-center justify-between">
                                        <p className="text-shop-text-subtle dark:text-gray-400 font-sans text-sm">Stainless Steel • 1L</p>
                                        <span className="font-bold text-shop-text-main dark:text-white">$55.00</span>
                                    </div>
                                </div>
                            </div>
                            {/* Product Card 8 */}
                            <div className="group flex flex-col gap-3 product-card">
                                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg bg-gray-100 dark:bg-[#2a261a]">
                                    <img alt="Close up of green unroasted coffee beans" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" data-alt="Green unroasted coffee beans texture" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD60YR6y1FL8dH87Gi9mhtxj5nACUomMp_PEiUUqEeFQRXfi7lCJOel5b2n6CELVrb4c9JMvsrY8LhUr1dPGN2pRyXF7guUosb2bRFeNamKesr7KuugZWui-Wa2Jp67TihAJ_vSVczHSGefpZFUjq8wxsA-TAgMMNiOskFDwFShjh0zmXlHQYsKlotq6thre4NfCbY05FXBxyFocycnp8fwVrTcfq-FUIaB949fDBD3z1SiO3KinpYqXsKG0JOzYl631eeRkW_drpM" style={{ filter: "sepia(0.3) contrast(1.1)" }} />
                                    <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out flex justify-center pb-6 bg-gradient-to-t from-black/50 to-transparent">
                                        <button className="bg-white text-shop-text-main hover:bg-shop-primary hover:text-shop-text-main shadow-lg h-10 px-6 rounded-full text-sm font-bold flex items-center gap-2 transition-colors">
                                            <span className="material-symbols-outlined text-[18px]">visibility</span>
                                            Quick View
                                        </button>
                                    </div>
                                </div>
                                <div className="flex flex-col gap-1">
                                    <h3 className="text-lg font-bold text-shop-text-main dark:text-white group-hover:text-shop-primary transition-colors">Sumatra Mandheling</h3>
                                    <div className="flex items-center justify-between">
                                        <p className="text-shop-text-subtle dark:text-gray-400 font-sans text-sm">Medium-Dark • Earthy</p>
                                        <span className="font-bold text-shop-text-main dark:text-white">$26.00</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/* Pagination / Load More */}
                        <div className="mt-16 flex justify-center">
                            <button className="flex items-center gap-2 px-8 py-3 rounded-lg border border-[#e5e2db] dark:border-[#3a352a] text-shop-text-main dark:text-white hover:border-shop-primary hover:text-shop-primary transition-all duration-300 group">
                                <span className="font-bold">View Full Catalog</span>
                                <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">arrow_forward</span>
                            </button>
                        </div>
                    </section>
                    {/* Newsletter Section */}
                    <section className="bg-[#f2efe9] dark:bg-[#2a261a] py-20 px-6 mt-12">
                        <div className="max-w-[1200px] mx-auto text-center">
                            <span className="material-symbols-outlined text-5xl text-shop-primary mb-6">mail</span>
                            <h2 className="text-3xl md:text-4xl font-bold text-shop-text-main dark:text-white mb-4">Join the Coffee Club</h2>
                            <p className="text-shop-text-subtle dark:text-gray-300 max-w-lg mx-auto mb-8 font-sans">
                                Subscribe to receive weekly brewing tips, early access to limited micro-lots, and exclusive offers.
                            </p>
                            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                                <input className="flex-1 px-4 py-3 rounded-lg bg-white dark:bg-[#3a352a] border border-[#e5e2db] dark:border-[#4a453a] focus:outline-none focus:border-shop-primary dark:text-white font-sans" placeholder="Email address" type="email" />
                                <button className="px-6 py-3 rounded-lg bg-shop-primary hover:bg-shop-primary/90 text-shop-text-main font-bold transition-colors whitespace-nowrap" type="button">
                                    Sign Up
                                </button>
                            </form>
                            <p className="text-xs text-shop-text-subtle dark:text-gray-500 mt-4 font-sans">
                                We respect your privacy. Unsubscribe at any time.
                            </p>
                        </div>
                    </section>
                </main>
                {/* Footer */}
                <footer className="bg-shop-bg-light dark:bg-shop-bg-dark pt-16 pb-8 px-6 border-t border-[#e5e2db] dark:border-[#3a352a]">
                    <div className="max-w-[1200px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
                        <div className="col-span-2 md:col-span-1 flex flex-col gap-4">
                            <div className="flex items-center gap-2 mb-2">
                                <span className="material-symbols-outlined text-shop-primary">coffee_maker</span>
                                <span className="font-bold text-lg text-shop-text-main dark:text-white">Artisanal Coffee Co.</span>
                            </div>
                            <p className="text-sm text-shop-text-subtle dark:text-gray-400 font-sans">
                                Crafting exceptional coffee moments since 1920. Sustainably sourced, expertly roasted.
                            </p>
                            <div className="flex gap-4 mt-2">
                                {/* Social Icons Placeholder */}
                                <div className="w-8 h-8 rounded-full bg-[#e5e2db] dark:bg-[#3a352a] flex items-center justify-center text-shop-text-main dark:text-white hover:bg-shop-primary hover:text-shop-text-main cursor-pointer transition-colors">
                                    <span className="font-sans font-bold text-xs">IG</span>
                                </div>
                                <div className="w-8 h-8 rounded-full bg-[#e5e2db] dark:bg-[#3a352a] flex items-center justify-center text-shop-text-main dark:text-white hover:bg-shop-primary hover:text-shop-text-main cursor-pointer transition-colors">
                                    <span className="font-sans font-bold text-xs">FB</span>
                                </div>
                                <div className="w-8 h-8 rounded-full bg-[#e5e2db] dark:bg-[#3a352a] flex items-center justify-center text-shop-text-main dark:text-white hover:bg-shop-primary hover:text-shop-text-main cursor-pointer transition-colors">
                                    <span className="font-sans font-bold text-xs">TW</span>
                                </div>
                            </div>
                        </div>
                        <div className="flex flex-col gap-4">
                            <h4 className="font-bold text-shop-text-main dark:text-white uppercase tracking-wider text-sm">Shop</h4>
                            <Link className="text-sm text-shop-text-subtle dark:text-gray-400 hover:text-shop-primary transition-colors font-sans" to="/shop">All Coffee</Link>
                            <Link className="text-sm text-shop-text-subtle dark:text-gray-400 hover:text-shop-primary transition-colors font-sans" to="/shop">Equipment</Link>
                            <Link className="text-sm text-shop-text-subtle dark:text-gray-400 hover:text-shop-primary transition-colors font-sans" to="#">Subscription</Link>
                            <Link className="text-sm text-shop-text-subtle dark:text-gray-400 hover:text-shop-primary transition-colors font-sans" to="#">Gifts</Link>
                        </div>
                        <div className="flex flex-col gap-4">
                            <h4 className="font-bold text-shop-text-main dark:text-white uppercase tracking-wider text-sm">About</h4>
                            <Link className="text-sm text-shop-text-subtle dark:text-gray-400 hover:text-shop-primary transition-colors font-sans" to="/story">Our Story</Link>
                            <Link className="text-sm text-shop-text-subtle dark:text-gray-400 hover:text-shop-primary transition-colors font-sans" to="/story">Sourcing</Link>
                            <Link className="text-sm text-shop-text-subtle dark:text-gray-400 hover:text-shop-primary transition-colors font-sans" to="/story">Roastery</Link>
                            <Link className="text-sm text-shop-text-subtle dark:text-gray-400 hover:text-shop-primary transition-colors font-sans" to="/contact">Careers</Link>
                        </div>
                        <div className="flex flex-col gap-4">
                            <h4 className="font-bold text-shop-text-main dark:text-white uppercase tracking-wider text-sm">Help</h4>
                            <Link className="text-sm text-shop-text-subtle dark:text-gray-400 hover:text-shop-primary transition-colors font-sans" to="#">Shipping & Returns</Link>
                            <Link className="text-sm text-shop-text-subtle dark:text-gray-400 hover:text-shop-primary transition-colors font-sans" to="/brewing-guide">Brew Guides</Link>
                            <Link className="text-sm text-shop-text-subtle dark:text-gray-400 hover:text-shop-primary transition-colors font-sans" to="#">FAQ</Link>
                            <Link className="text-sm text-shop-text-subtle dark:text-gray-400 hover:text-shop-primary transition-colors font-sans" to="/contact">Contact Us</Link>
                        </div>
                    </div>
                    <div className="max-w-[1200px] mx-auto border-t border-[#e5e2db] dark:border-[#3a352a] pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                        <p className="text-xs text-shop-text-subtle dark:text-gray-500 font-sans">
                            © 2023 Artisanal Coffee Co. All rights reserved.
                        </p>
                        <div className="flex gap-6">
                            <Link className="text-xs text-shop-text-subtle dark:text-gray-500 hover:text-shop-text-main dark:hover:text-white font-sans" to="#">Privacy Policy</Link>
                            <Link className="text-xs text-shop-text-subtle dark:text-gray-500 hover:text-shop-text-main dark:hover:text-white font-sans" to="#">Terms of Service</Link>
                        </div>
                    </div>
                </footer>
            </div>
        </div>
    )
}
