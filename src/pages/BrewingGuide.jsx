
import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useMobileMenu } from '../context/MobileMenuContext';
import MagneticButton from '../components/MagneticButton';

gsap.registerPlugin(ScrollTrigger);

export default function BrewingGuide() {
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

            // Essentials Cards
            gsap.from('.essential-card', {
                scrollTrigger: {
                    trigger: '.essentials-grid',
                    start: 'top 80%',
                },
                y: 30,
                opacity: 0,
                duration: 0.8,
                stagger: 0.1,
                ease: 'power2.out'
            });

            // Method Cards
            gsap.from('.method-card', {
                scrollTrigger: {
                    trigger: '.methods-grid',
                    start: 'top 80%',
                },
                y: 50,
                opacity: 0,
                duration: 0.8,
                stagger: 0.1,
                ease: 'power2.out'
            });

        }, mainRef);
        return () => ctx.revert();
    }, []);

    return (
        <div ref={mainRef} className="bg-shop-bg-light dark:bg-shop-bg-dark font-display text-shop-text-main antialiased selection:bg-shop-primary/30">
            <div className="relative flex h-auto min-h-screen w-full flex-col overflow-x-hidden">
                {/* Navbar */}
                <header className="sticky top-0 z-50 flex items-center justify-between whitespace-nowrap border-b border-solid border-[#e6e3db] bg-white/95 backdrop-blur-md px-6 py-4 dark:border-white/10 dark:bg-shop-bg-dark/95 lg:px-20">
                    <div className="flex items-center gap-8">
                        <div className="flex items-center gap-4 text-shop-text-main dark:text-white">
                            <div className="size-8 text-shop-primary">
                                <span className="material-symbols-outlined text-[32px]">coffee_maker</span>
                            </div>
                            <Link to="/" className="text-xl font-bold leading-tight tracking-[-0.015em] lg:text-2xl">Artisanal Coffee Co.</Link>
                        </div>
                        <nav className="hidden items-center gap-9 lg:flex">
                            <Link className="text-sm font-medium leading-normal text-shop-text-main hover:text-shop-primary dark:text-white/80 dark:hover:text-shop-primary transition-colors" to="/shop">Shop</Link>
                            <Link className="text-sm font-medium leading-normal text-shop-text-main hover:text-shop-primary dark:text-white/80 dark:hover:text-shop-primary transition-colors" to="#">Subscriptions</Link>
                            <Link className="text-sm font-medium leading-normal text-shop-primary underline underline-offset-4" to="/brewing-guide">Brew Guides</Link>
                            <Link className="text-sm font-medium leading-normal text-shop-text-main hover:text-shop-primary dark:text-white/80 dark:hover:text-shop-primary transition-colors" to="/story">Our Story</Link>
                        </nav>
                    </div>
                    <div className="flex items-center gap-4 lg:gap-8">
                        <label className="hidden flex-col min-w-40 !h-10 max-w-64 lg:flex">
                            <div className="flex w-full flex-1 items-stretch rounded-xl h-full border border-[#e6e3db] dark:border-white/10 bg-transparent transition-colors focus-within:border-shop-primary">
                                <div className="text-shop-text-subtle flex items-center justify-center pl-4">
                                    <span className="material-symbols-outlined text-[20px]">search</span>
                                </div>
                                <input className="flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-xl bg-transparent text-shop-text-main focus:outline-0 focus:ring-0 border-none placeholder:text-shop-text-subtle px-4 pl-2 text-sm font-normal leading-normal dark:text-white" placeholder="Search origins..." defaultValue="" />
                            </div>
                        </label>
                        <Link to="/cart" className="group flex cursor-pointer items-center justify-center overflow-hidden rounded-full p-2 text-shop-text-main hover:bg-[#f5f3f0] dark:text-white dark:hover:bg-white/10 transition-colors">
                            <span className="material-symbols-outlined">shopping_bag</span>
                        </Link>
                        <button className="lg:hidden group flex cursor-pointer items-center justify-center overflow-hidden rounded-full p-2 text-shop-text-main hover:bg-[#f5f3f0] dark:text-white dark:hover:bg-white/10 transition-colors" onClick={openMenu}>
                            <span className="material-symbols-outlined">menu</span>
                        </button>
                    </div>
                </header>
                {/* Main Content Area */}
                <main className="flex-1">
                    {/* Hero Section with Vintage Aesthetic */}
                    <div className="relative w-full">
                        {/* Background Image with Overlay */}
                        <div className="absolute inset-0 z-0 h-full w-full bg-cover bg-center bg-no-repeat" data-alt="Close up of coffee beans and elegant pouring setup" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAESw42MK-6WS4lD01hB4pu7QZKcoiFzo-VU4hQOYnIhC8rcOFz1KzLHU-zIitnlOsf8QOS_kqyYxbcgAsOSKRlujeYSYASGx3yFAji4UsXQn83gsBxCNUW7PJQIbEp6i-g5YRHX_R_uncDNUQYY3KBUn4kW2qcjyM3HIzrhKH9bRRY_XaZ6qXHaeQIGOwEIpWUMtDYLqZr4QuqonQBEiEOdJoNR6CHkMYB8DeQgOzYDFcrkFOemSl4JytZFYutjhm7NTgCnUU1P9o')" }} data-scroll data-scroll-speed="-0.5">
                            <div className="absolute inset-0 bg-[#221e10]/60 mix-blend-multiply"></div>
                            <div className="absolute inset-0 bg-gradient-to-t from-shop-bg-dark/90 via-transparent to-transparent"></div>
                        </div>
                        <div className="relative z-10 mx-auto flex max-w-[960px] flex-col items-center justify-center gap-6 px-6 py-32 text-center lg:py-40 hero-content">
                            <span className="inline-block rounded-full border border-white/20 bg-white/10 px-4 py-1 text-xs font-medium uppercase tracking-widest text-white backdrop-blur-sm">
                                Est. 2024
                            </span>
                            <h1 className="font-display text-5xl font-medium text-white lg:text-7xl italic tracking-tight">
                                The Art of Extraction
                            </h1>
                            <p className="max-w-xl text-lg font-light leading-relaxed text-white/90 lg:text-xl">
                                A curated guide to mastering the delicate variables of time, temperature, and texture. Discover the perfect method for your morning ritual.
                            </p>
                            <div className="mt-4 flex gap-4">
                                <MagneticButton>
                                    <button className="flex h-12 min-w-[160px] cursor-pointer items-center justify-center gap-2 rounded-full bg-shop-primary px-6 text-base font-bold text-shop-bg-dark transition-transform hover:scale-105 hover:bg-[#ffcc33]">
                                        Explore Methods
                                    </button>
                                </MagneticButton>
                            </div>
                        </div>
                    </div>
                    {/* Essentials Section (Top Tips) */}
                    <section className="bg-shop-bg-light dark:bg-shop-bg-dark py-16 lg:py-24">
                        <div className="mx-auto max-w-[960px] px-6">
                            <div className="mb-12 flex flex-col items-center text-center">
                                <span className="material-symbols-outlined mb-4 text-4xl text-shop-primary">spa</span>
                                <h2 className="mb-3 text-3xl font-bold text-shop-text-main dark:text-white lg:text-4xl">Essentials of the Craft</h2>
                                <p className="max-w-lg text-shop-text-subtle dark:text-gray-400">Before you begin, ensure your variables are precise. The difference between good and exceptional lies in the details.</p>
                            </div>
                            <div className="grid gap-6 md:grid-cols-3 essentials-grid">
                                {/* Card 1 */}
                                <div className="group relative flex flex-col items-center gap-4 rounded-xl border border-[#e6e3db] bg-white p-8 text-center shadow-sm transition-all hover:-translate-y-1 hover:shadow-md dark:border-white/10 dark:bg-white/5 essential-card">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#f8f8f5] text-shop-text-main dark:bg-white/10 dark:text-white">
                                        <span className="material-symbols-outlined">thermostat</span>
                                    </div>
                                    <div className="space-y-2">
                                        <h3 className="text-lg font-bold text-shop-text-main dark:text-white">Water Temperature</h3>
                                        <p className="text-sm leading-relaxed text-shop-text-subtle dark:text-gray-400">
                                            Ideal range between <span className="font-medium text-shop-primary">195°F and 205°F</span>. Too hot burns the grounds; too cool leads to under-extraction.
                                        </p>
                                    </div>
                                </div>
                                {/* Card 2 */}
                                <div className="group relative flex flex-col items-center gap-4 rounded-xl border border-[#e6e3db] bg-white p-8 text-center shadow-sm transition-all hover:-translate-y-1 hover:shadow-md dark:border-white/10 dark:bg-white/5 essential-card">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#f8f8f5] text-shop-text-main dark:bg-white/10 dark:text-white">
                                        <span className="material-symbols-outlined">grain</span>
                                    </div>
                                    <div className="space-y-2">
                                        <h3 className="text-lg font-bold text-shop-text-main dark:text-white">Grind Consistency</h3>
                                        <p className="text-sm leading-relaxed text-shop-text-subtle dark:text-gray-400">
                                            Uniform particle size is crucial. Adjust from coarse sea salt for French Press to fine sand for Espresso.
                                        </p>
                                    </div>
                                </div>
                                {/* Card 3 */}
                                <div className="group relative flex flex-col items-center gap-4 rounded-xl border border-[#e6e3db] bg-white p-8 text-center shadow-sm transition-all hover:-translate-y-1 hover:shadow-md dark:border-white/10 dark:bg-white/5 essential-card">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#f8f8f5] text-shop-text-main dark:bg-white/10 dark:text-white">
                                        <span className="material-symbols-outlined">history_toggle_off</span>
                                    </div>
                                    <div className="space-y-2">
                                        <h3 className="text-lg font-bold text-shop-text-main dark:text-white">Freshness & Time</h3>
                                        <p className="text-sm leading-relaxed text-shop-text-subtle dark:text-gray-400">
                                            Use beans within 2-4 weeks of roasting. Grind immediately before brewing to preserve volatile aromatics.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                    {/* Methods Grid */}
                    <section className="border-t border-[#e6e3db] bg-white px-6 py-20 dark:border-white/10 dark:bg-[#1a170c]">
                        <div className="mx-auto max-w-[1100px]">
                            <div className="mb-12 flex items-end justify-between border-b border-[#e6e3db] pb-6 dark:border-white/10">
                                <div>
                                    <h2 className="text-3xl font-bold text-shop-text-main dark:text-white lg:text-4xl">Select Your Method</h2>
                                    <p className="mt-2 text-shop-text-subtle dark:text-gray-400">Choose a technique to view the step-by-step guide.</p>
                                </div>
                                <div className="hidden text-sm font-medium text-shop-text-main dark:text-white sm:block">
                                    Showing 4 Methods
                                </div>
                            </div>
                            <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4 methods-grid">
                                {/* Method Card 1: French Press */}
                                <div className="group flex flex-col gap-4 method-card">
                                    <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-[#f8f8f5] dark:bg-white/5">
                                        <div className="absolute inset-0 flex items-center justify-center p-8 opacity-90 transition-opacity duration-300 group-hover:opacity-100">
                                            {/* Placeholder for line-art illustration */}
                                            <img alt="French press on a wooden table" className="h-full w-full object-cover opacity-80 mix-blend-multiply grayscale transition-all duration-500 group-hover:scale-105 group-hover:grayscale-0 dark:opacity-60" data-alt="French Press brewing method visualization" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBAluVQNPEiI-o2bAQP8D7-GbR4sYKyJ62-8YG1yKg4151Z17qEUEM6qa23LE0doTU0-jtbkSa9iu30jY0VBGPNX1NPexh3BdL51m-KepItj2aH9PEyX6zRMKTLwX4KXbAHHrAi7Td8w3tZDNKT0tbVdF3WreEwvbIuOUhrVcVa16hKEAN2sBnVyzf0DZ3ple3uddUki1tG_7t3w1P8lvAcqo2AjQ4su34mrogIkZe1toCBSiwXV7eFT594PwuMVoyEogVI4ACmMDc" />
                                        </div>
                                        <div className="absolute right-3 top-3 rounded-full bg-white px-2 py-1 text-xs font-bold text-shop-text-main shadow-sm dark:bg-shop-bg-dark dark:text-white">
                                            4 Min
                                        </div>
                                    </div>
                                    <div className="flex flex-col gap-2">
                                        <div className="flex items-center justify-between">
                                            <h3 className="font-display text-xl font-bold text-shop-text-main dark:text-white group-hover:text-shop-primary transition-colors">French Press</h3>
                                            <span className="material-symbols-outlined text-shop-text-subtle opacity-0 transition-opacity group-hover:opacity-100">arrow_forward</span>
                                        </div>
                                        <p className="text-sm text-shop-text-subtle dark:text-gray-400">Rich & Full-Bodied</p>
                                        <div className="flex items-center gap-1 text-xs text-shop-text-subtle">
                                            <span>Difficulty:</span>
                                            <div className="flex text-shop-primary">
                                                <span className="material-symbols-outlined text-[14px] font-fill">circle</span>
                                                <span className="material-symbols-outlined text-[14px] font-fill">circle</span>
                                                <span className="material-symbols-outlined text-[14px] opacity-30">circle</span>
                                                <span className="material-symbols-outlined text-[14px] opacity-30">circle</span>
                                                <span className="material-symbols-outlined text-[14px] opacity-30">circle</span>
                                            </div>
                                        </div>
                                        <button className="mt-2 w-full rounded-lg border border-[#e6e3db] py-2 text-sm font-bold text-shop-text-main transition-colors hover:bg-shop-text-main hover:text-white dark:border-white/20 dark:text-white dark:hover:bg-white dark:hover:text-shop-bg-dark">
                                            View Guide
                                        </button>
                                    </div>
                                </div>
                                {/* Method Card 2: Chemex */}
                                <div className="group flex flex-col gap-4 method-card">
                                    <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-[#f8f8f5] dark:bg-white/5">
                                        <div className="absolute inset-0 flex items-center justify-center p-8 opacity-90 transition-opacity duration-300 group-hover:opacity-100">
                                            <img alt="Chemex coffee maker pouring" className="h-full w-full object-cover opacity-80 mix-blend-multiply grayscale transition-all duration-500 group-hover:scale-105 group-hover:grayscale-0 dark:opacity-60" data-alt="Chemex brewing method visualization" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB44d5TXHLFv6IjlYezcJqVrQBDTeYCbKQEOuTL2ylJz0RL631AGiFAf4zoBmoZHCoCdqKErtG8cdjtID_Tr0OAdXrkAZZc7pP0phboc4n0sqd5H0wSQIxrAoT2NTZvHa8u84d36XsWYDbQYwYSF9ae4mos5WtvUMWQ3eVRgyrZvIsehbxAHGOUxxOhrs71v0BGP86HlXujNdXSbuidgkhIDvW7TqUfPY1mmevK634-pIitNXZnRzHj5dTYxZ7murzou5P6x2eyni8" />
                                        </div>
                                        <div className="absolute right-3 top-3 rounded-full bg-white px-2 py-1 text-xs font-bold text-shop-text-main shadow-sm dark:bg-shop-bg-dark dark:text-white">
                                            5 Min
                                        </div>
                                    </div>
                                    <div className="flex flex-col gap-2">
                                        <div className="flex items-center justify-between">
                                            <h3 className="font-display text-xl font-bold text-shop-text-main dark:text-white group-hover:text-shop-primary transition-colors">The Chemex</h3>
                                            <span className="material-symbols-outlined text-shop-text-subtle opacity-0 transition-opacity group-hover:opacity-100">arrow_forward</span>
                                        </div>
                                        <p className="text-sm text-shop-text-subtle dark:text-gray-400">Clean & Aromatic</p>
                                        <div className="flex items-center gap-1 text-xs text-shop-text-subtle">
                                            <span>Difficulty:</span>
                                            <div className="flex text-shop-primary">
                                                <span className="material-symbols-outlined text-[14px] font-fill">circle</span>
                                                <span className="material-symbols-outlined text-[14px] font-fill">circle</span>
                                                <span className="material-symbols-outlined text-[14px] font-fill">circle</span>
                                                <span className="material-symbols-outlined text-[14px] font-fill">circle</span>
                                                <span className="material-symbols-outlined text-[14px] opacity-30">circle</span>
                                            </div>
                                        </div>
                                        <Link to="/chemex-guide" className="mt-2 w-full flex items-center justify-center rounded-lg border border-[#e6e3db] py-2 text-sm font-bold text-shop-text-main transition-colors hover:bg-shop-text-main hover:text-white dark:border-white/20 dark:text-white dark:hover:bg-white dark:hover:text-shop-bg-dark">
                                            View Guide
                                        </Link>
                                    </div>
                                </div>
                                {/* Method Card 3: AeroPress */}
                                <div className="group flex flex-col gap-4 method-card">
                                    <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-[#f8f8f5] dark:bg-white/5">
                                        <div className="absolute inset-0 flex items-center justify-center p-8 opacity-90 transition-opacity duration-300 group-hover:opacity-100">
                                            <img alt="Aeropress setup on counter" className="h-full w-full object-cover opacity-80 mix-blend-multiply grayscale transition-all duration-500 group-hover:scale-105 group-hover:grayscale-0 dark:opacity-60" data-alt="AeroPress brewing method visualization" src="https://lh3.googleusercontent.com/aida-public/AB6AXuArocmbMwHfp2Zr7JmuTurrjqYHKQGqXyVYpVGyDRk6CYKJe0JesWxRFDrqHl2Gf7YzCzfP9iwM5SKR5XMszZEkCO5m3kXyzO6IFACvQoohxX2ekR2s_6432hKe4PWZRjpcLyb1wMUon3bAvxPBdcLsHUfoQ6ALMUJWDi8SPmQtZaoX7fY3TSTm1muE51LKD9ooKrlaxgGglr07HK3AoaTk5miNfPUjSHy8_MQAyjuDuSF0RrWxOxvMg9opO_n9ojiCEoaAqi5u9Jg" />
                                        </div>
                                        <div className="absolute right-3 top-3 rounded-full bg-white px-2 py-1 text-xs font-bold text-shop-text-main shadow-sm dark:bg-shop-bg-dark dark:text-white">
                                            2 Min
                                        </div>
                                    </div>
                                    <div className="flex flex-col gap-2">
                                        <div className="flex items-center justify-between">
                                            <h3 className="font-display text-xl font-bold text-shop-text-main dark:text-white group-hover:text-shop-primary transition-colors">AeroPress</h3>
                                            <span className="material-symbols-outlined text-shop-text-subtle opacity-0 transition-opacity group-hover:opacity-100">arrow_forward</span>
                                        </div>
                                        <p className="text-sm text-shop-text-subtle dark:text-gray-400">Versatile & Strong</p>
                                        <div className="flex items-center gap-1 text-xs text-shop-text-subtle">
                                            <span>Difficulty:</span>
                                            <div className="flex text-shop-primary">
                                                <span className="material-symbols-outlined text-[14px] font-fill">circle</span>
                                                <span className="material-symbols-outlined text-[14px] font-fill">circle</span>
                                                <span className="material-symbols-outlined text-[14px] font-fill">circle</span>
                                                <span className="material-symbols-outlined text-[14px] opacity-30">circle</span>
                                                <span className="material-symbols-outlined text-[14px] opacity-30">circle</span>
                                            </div>
                                        </div>
                                        <button className="mt-2 w-full rounded-lg border border-[#e6e3db] py-2 text-sm font-bold text-shop-text-main transition-colors hover:bg-shop-text-main hover:text-white dark:border-white/20 dark:text-white dark:hover:bg-white dark:hover:text-shop-bg-dark">
                                            View Guide
                                        </button>
                                    </div>
                                </div>
                                {/* Method Card 4: V60 */}
                                <div className="group flex flex-col gap-4 method-card">
                                    <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-[#f8f8f5] dark:bg-white/5">
                                        <div className="absolute inset-0 flex items-center justify-center p-8 opacity-90 transition-opacity duration-300 group-hover:opacity-100">
                                            <img alt="Pour over coffee V60 method" className="h-full w-full object-cover opacity-80 mix-blend-multiply grayscale transition-all duration-500 group-hover:scale-105 group-hover:grayscale-0 dark:opacity-60" data-alt="V60 Pour Over brewing method visualization" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA_1gigMQOhh5YUAsfYHgs3gGo1og8-AYVbzEjiJO1GSHskcvpUkTWpsUmAtVzO3VZeK0Qadh_JItO8RrLCif4fhz4I95yl4nn55Jms8PTNWlhzDE1vbZXYjRqdRdJXyGeLIF-7EDpoa-0kpow4KeknCI1RT1eDgyj8M624p8n-t3MuelKaPD5rNIPUDqvKWhKikpPHS8cXXmAGO6rv7_Rn_3JescZu22Oikpax0E-cB45T3olR_Jdt_7nfXk6JFc5MwE632uOijsc" />
                                        </div>
                                        <div className="absolute right-3 top-3 rounded-full bg-white px-2 py-1 text-xs font-bold text-shop-text-main shadow-sm dark:bg-shop-bg-dark dark:text-white">
                                            3 Min
                                        </div>
                                    </div>
                                    <div className="flex flex-col gap-2">
                                        <div className="flex items-center justify-between">
                                            <h3 className="font-display text-xl font-bold text-shop-text-main dark:text-white group-hover:text-shop-primary transition-colors">V60 Pour Over</h3>
                                            <span className="material-symbols-outlined text-shop-text-subtle opacity-0 transition-opacity group-hover:opacity-100">arrow_forward</span>
                                        </div>
                                        <p className="text-sm text-shop-text-subtle dark:text-gray-400">Bright & Complex</p>
                                        <div className="flex items-center gap-1 text-xs text-shop-text-subtle">
                                            <span>Difficulty:</span>
                                            <div className="flex text-shop-primary">
                                                <span className="material-symbols-outlined text-[14px] font-fill">circle</span>
                                                <span className="material-symbols-outlined text-[14px] font-fill">circle</span>
                                                <span className="material-symbols-outlined text-[14px] font-fill">circle</span>
                                                <span className="material-symbols-outlined text-[14px] font-fill">circle</span>
                                                <span className="material-symbols-outlined text-[14px] font-fill">circle</span>
                                            </div>
                                        </div>
                                        <button className="mt-2 w-full rounded-lg border border-[#e6e3db] py-2 text-sm font-bold text-shop-text-main transition-colors hover:bg-shop-text-main hover:text-white dark:border-white/20 dark:text-white dark:hover:bg-white dark:hover:text-shop-bg-dark">
                                            View Guide
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                    {/* Newsletter/CTA Section */}
                    <section className="bg-[#f8f8f5] px-6 py-20 dark:bg-shop-bg-dark">
                        <div className="mx-auto flex max-w-[960px] flex-col items-center justify-between gap-10 overflow-hidden rounded-2xl bg-[#221e10] p-10 text-white shadow-xl dark:bg-white/5 md:flex-row md:p-16">
                            <div className="flex flex-col gap-4 md:max-w-md">
                                <h2 className="font-display text-3xl font-bold md:text-4xl">Join the Inner Circle</h2>
                                <p className="text-white/70">Receive exclusive brewing tips, early access to rare single-origin drops, and invitations to our tasting events.</p>
                            </div>
                            <div className="w-full md:w-auto">
                                <form className="flex w-full flex-col gap-3 sm:flex-row">
                                    <input className="w-full rounded-lg border-white/20 bg-white/10 px-4 py-3 text-white placeholder-white/50 focus:border-shop-primary focus:ring-0 sm:min-w-[280px]" placeholder="Email Address" type="email" />
                                    <button className="whitespace-nowrap rounded-lg bg-shop-primary px-6 py-3 font-bold text-[#221e10] transition-colors hover:bg-[#ffcc33]" type="button">
                                        Subscribe
                                    </button>
                                </form>
                            </div>
                        </div>
                    </section>
                </main>
                {/* Minimal Footer */}
                <footer className="bg-white px-6 py-12 text-center dark:bg-shop-bg-dark border-t border-[#e6e3db] dark:border-white/10">
                    <div className="mx-auto flex max-w-[960px] flex-col items-center gap-8">
                        <div className="flex items-center gap-2 text-shop-text-main dark:text-white">
                            <span className="material-symbols-outlined text-[24px]">coffee_maker</span>
                            <span className="font-bold">Artisanal Coffee Co.</span>
                        </div>
                        <div className="flex gap-8 text-sm font-medium text-shop-text-subtle dark:text-gray-400">
                            <Link className="hover:text-shop-primary transition-colors" to="#">Instagram</Link>
                            <Link className="hover:text-shop-primary transition-colors" to="#">Twitter</Link>
                            <Link className="hover:text-shop-primary transition-colors" to="/contact">Contact</Link>
                            <Link className="hover:text-shop-primary transition-colors" to="#">Privacy</Link>
                        </div>
                        <p className="text-xs text-shop-text-subtle/50 dark:text-gray-600">© 2024 Artisanal Coffee Co. All rights reserved.</p>
                    </div>
                </footer>
            </div>
        </div>
    )
}
