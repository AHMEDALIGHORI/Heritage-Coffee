
import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useMobileMenu } from '../context/MobileMenuContext';
import MagneticButton from '../components/MagneticButton';

gsap.registerPlugin(ScrollTrigger);

export default function ChemexGuide() {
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

            // Essentials Sidebar
            gsap.from('.essentials-sidebar', {
                x: -30,
                opacity: 0,
                duration: 1,
                ease: 'power2.out',
                delay: 0.5
            });

            // Steps Stagger
            gsap.from('.step-item', {
                scrollTrigger: {
                    trigger: '.steps-container',
                    start: 'top 80%',
                },
                y: 50,
                opacity: 0,
                duration: 0.8,
                stagger: 0.2,
                ease: 'power2.out'
            });

        }, mainRef);
        return () => ctx.revert();
    }, []);

    return (
        <div ref={mainRef} className="bg-chemex-bg-light dark:bg-chemex-bg-dark text-[#181411] dark:text-[#f4f2f0] antialiased min-h-screen flex flex-col transition-colors duration-300 font-display">
            {/* Top Navigation */}
            <div className="relative flex w-full flex-col">
                <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-[#e6e0db] dark:border-[#3e2c22] px-10 py-4 bg-chemex-bg-light/95 dark:bg-chemex-bg-dark/95 backdrop-blur-sm sticky top-0 z-50">
                    <div className="flex items-center gap-8">
                        <div className="flex items-center gap-4 text-[#181411] dark:text-[#f4f2f0]">
                            <div className="size-8 text-chemex-primary">
                                <span className="material-symbols-outlined !text-3xl">coffee_maker</span>
                            </div>
                            <h2 className="text-2xl font-bold italic tracking-tight">The Coffee Archive</h2>
                        </div>
                        <nav className="hidden md:flex items-center gap-9">
                            <Link className="text-[#181411] dark:text-[#f4f2f0] text-lg font-medium hover:text-chemex-primary transition-colors" to="/shop">Shop</Link>
                            <Link className="text-[#181411] dark:text-[#f4f2f0] text-lg font-medium hover:text-chemex-primary transition-colors" to="/shop">Beans</Link>
                            <Link className="text-chemex-primary text-lg font-bold italic border-b-2 border-chemex-primary" to="/brewing-guide">Brew Guides</Link>
                            <Link className="text-[#181411] dark:text-[#f4f2f0] text-lg font-medium hover:text-chemex-primary transition-colors" to="#">Journal</Link>
                        </nav>
                    </div>
                    <div className="flex items-center gap-4">
                        <button className="flex items-center justify-center size-10 rounded-full hover:bg-[#e6e0db] dark:hover:bg-[#3e2c22] transition-colors">
                            <span className="material-symbols-outlined">search</span>
                        </button>
                        <Link to="/cart" className="hidden sm:flex items-center justify-center size-10 rounded-full hover:bg-[#e6e0db] dark:hover:bg-[#3e2c22] transition-colors">
                            <span className="material-symbols-outlined">shopping_bag</span>
                        </Link>
                        <Link to="/contact" className="flex px-5 py-2 rounded-full bg-chemex-primary text-white text-base font-bold hover:bg-chemex-primary/90 transition-colors">
                            Log In
                        </Link>
                        <button className="md:hidden text-[#181411] dark:text-[#f4f2f0]" onClick={openMenu}>
                            <span className="material-symbols-outlined">menu</span>
                        </button>
                    </div>
                </header>
            </div>
            {/* Main Content Area */}
            <main className="flex-1 w-full max-w-[1200px] mx-auto p-4 md:p-8 lg:p-12">
                {/* Hero Section */}
                <section className="relative rounded-xl overflow-hidden min-h-[500px] flex items-center justify-center mb-16 shadow-lg group">
                    <div className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105" data-alt="Close up of a barista pouring hot water into a Chemex coffee maker with a gooseneck kettle in a moody, warm lit cafe." style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDxNXeovVy0pPdkGc3JqzuASAgMRbZoN1aXgs2lpQwEZhNlL2mxNOTmeXpBGOFFkvgJIfO4H-NSxFSRK0RK-u4z43IUpFRjkCg5UnSwRqIZXzUUzK268XnDCBUqdoKcd0TIJuLYYIf3lThlahJNF3dIKMltvJF7MLGzaFhzTVpyixBWLQK-7Si8UdJNDT_RiWX9sNSMdv7hSVp9Zm5HLxFIhAJilpHsBRHrBXud8S-ZU3fPU_t_rWzfeBT0CCMnQOLZyC-w4uBtvB0')" }} data-scroll data-scroll-speed="-0.5"></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/30"></div>
                    <div className="relative z-10 text-center text-white max-w-3xl px-6 hero-content">
                        <span className="inline-block py-1 px-3 border border-white/30 rounded-full text-xs font-bold tracking-widest uppercase mb-4 bg-white/10 backdrop-blur-md">Brewing Guide 03</span>
                        <h1 className="text-5xl md:text-7xl font-display font-bold italic mb-6 leading-tight">The Chemex Ritual</h1>
                        <p className="text-lg md:text-xl font-sans font-light text-gray-200 max-w-2xl mx-auto leading-relaxed">
                            A guide to clarity and complexity. Master the art of the pour-over and unlock the delicate nuances of your single-origin beans.
                        </p>
                        <div className="mt-8 flex justify-center gap-4">
                            <MagneticButton>
                                <button className="bg-chemex-primary hover:bg-[#b8550e] text-white px-8 py-3 rounded-full font-bold transition-all shadow-lg hover:shadow-chemex-primary/30 flex items-center gap-2">
                                    <span className="material-symbols-outlined">play_circle</span>
                                    Watch Video
                                </button>
                            </MagneticButton>
                        </div>
                    </div>
                </section>
                {/* Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 relative">
                    {/* Sticky Sidebar: Essentials */}
                    <aside className="lg:col-span-4 lg:sticky lg:top-32 h-fit order-2 lg:order-1 essentials-sidebar">
                        <div className="bg-white dark:bg-[#2c2018] border border-[#e6e0db] dark:border-[#3e2c22] rounded-xl p-8 shadow-sm">
                            <h3 className="text-2xl font-display font-bold italic mb-6 text-[#181411] dark:text-white border-b border-[#e6e0db] dark:border-[#3e2c22] pb-4">
                                The Essentials
                            </h3>
                            <div className="space-y-6">
                                <div className="flex items-start gap-4">
                                    <div className="p-2 bg-chemex-primary/10 rounded-lg text-chemex-primary mt-1">
                                        <span className="material-symbols-outlined">scale</span>
                                    </div>
                                    <div>
                                        <p className="text-xs uppercase tracking-wider font-bold text-[#897261] dark:text-[#a89080] mb-1">Ratio</p>
                                        <p className="text-xl font-bold dark:text-[#f4f2f0]">1:15</p>
                                        <p className="text-sm text-[#897261] dark:text-[#a89080]">40g coffee / 600g water</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="p-2 bg-chemex-primary/10 rounded-lg text-chemex-primary mt-1">
                                        <span className="material-symbols-outlined">thermometer</span>
                                    </div>
                                    <div>
                                        <p className="text-xs uppercase tracking-wider font-bold text-[#897261] dark:text-[#a89080] mb-1">Temperature</p>
                                        <p className="text-xl font-bold dark:text-[#f4f2f0]">205°F / 96°C</p>
                                        <p className="text-sm text-[#897261] dark:text-[#a89080]">Off-boil by 30 seconds</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="p-2 bg-chemex-primary/10 rounded-lg text-chemex-primary mt-1">
                                        <span className="material-symbols-outlined">grain</span>
                                    </div>
                                    <div>
                                        <p className="text-xs uppercase tracking-wider font-bold text-[#897261] dark:text-[#a89080] mb-1">Grind Size</p>
                                        <p className="text-xl font-bold dark:text-[#f4f2f0]">Medium-Coarse</p>
                                        <p className="text-sm text-[#897261] dark:text-[#a89080]">Like sea salt</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="p-2 bg-chemex-primary/10 rounded-lg text-chemex-primary mt-1">
                                        <span className="material-symbols-outlined">timer</span>
                                    </div>
                                    <div>
                                        <p className="text-xs uppercase tracking-wider font-bold text-[#897261] dark:text-[#a89080] mb-1">Total Time</p>
                                        <p className="text-xl font-bold dark:text-[#f4f2f0]">4:00 - 5:00 min</p>
                                    </div>
                                </div>
                            </div>
                            <div className="mt-8 pt-6 border-t border-[#e6e0db] dark:border-[#3e2c22]">
                                <button className="w-full py-3 bg-[#181411] dark:bg-[#3e2c22] text-white rounded-lg font-bold hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
                                    <span className="material-symbols-outlined text-sm">shopping_bag</span>
                                    Shop Chemex Filters
                                </button>
                            </div>
                        </div>
                    </aside>
                    {/* Main Brewing Steps */}
                    <div className="lg:col-span-8 order-1 lg:order-2 steps-container">
                        <div className="relative pl-0 md:pl-8">
                            {/* Vertical Timeline Line */}
                            <div className="absolute left-0 md:left-8 top-4 bottom-0 w-[1px] bg-[#e6e0db] dark:bg-[#3e2c22] hidden md:block z-0"></div>
                            {/* Step 1 */}
                            <div className="relative mb-16 group step-item">
                                <div className="hidden md:flex absolute -left-12 top-0 size-8 bg-white dark:bg-[#2c2018] border border-chemex-primary text-chemex-primary rounded-full items-center justify-center font-bold z-10 shadow-sm">1</div>
                                <div className="md:ml-8">
                                    <div className="flex flex-col md:flex-row gap-6 items-start">
                                        <div className="flex-1">
                                            <div className="flex items-center gap-3 mb-3">
                                                <span className="md:hidden flex size-6 bg-chemex-primary text-white rounded-full items-center justify-center text-xs font-bold">1</span>
                                                <h3 className="text-3xl font-display font-bold text-[#181411] dark:text-white">Preparation</h3>
                                            </div>
                                            <p className="text-lg leading-relaxed text-[#5c4d43] dark:text-[#d0c0b0] mb-4">
                                                Place the filter in the Chemex with the triple-fold side facing the spout. This ensures the filter doesn't collapse into the spout during the pour, allowing air to escape.
                                            </p>
                                            <p className="text-lg leading-relaxed text-[#5c4d43] dark:text-[#d0c0b0]">
                                                Rinse the filter with hot water to remove any papery taste and to warm the vessel. <strong className="text-chemex-primary font-medium">Don't forget to pour out the rinse water</strong> before adding coffee.
                                            </p>
                                        </div>
                                        <div className="w-full md:w-48 aspect-square shrink-0 bg-[#f4f2f0] dark:bg-[#2c2018] rounded-xl flex items-center justify-center border border-[#e6e0db] dark:border-[#3e2c22]">
                                            <span className="material-symbols-outlined text-6xl text-chemex-primary/80">filter_alt</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            {/* Step 2 */}
                            <div className="relative mb-16 group step-item">
                                <div className="hidden md:flex absolute -left-12 top-0 size-8 bg-white dark:bg-[#2c2018] border border-chemex-primary text-chemex-primary rounded-full items-center justify-center font-bold z-10 shadow-sm">2</div>
                                <div className="md:ml-8">
                                    <div className="flex flex-col md:flex-row gap-6 items-start">
                                        <div className="flex-1">
                                            <div className="flex items-center gap-3 mb-3">
                                                <span className="md:hidden flex size-6 bg-chemex-primary text-white rounded-full items-center justify-center text-xs font-bold">2</span>
                                                <h3 className="text-3xl font-display font-bold text-[#181411] dark:text-white">The Bloom</h3>
                                            </div>
                                            <p className="text-lg leading-relaxed text-[#5c4d43] dark:text-[#d0c0b0] mb-4">
                                                Add your ground coffee (40g) and give the Chemex a gentle shake to level the bed. Start your timer.
                                            </p>
                                            <p className="text-lg leading-relaxed text-[#5c4d43] dark:text-[#d0c0b0]">
                                                Pour about 80g of water (double the weight of the coffee) over the grounds. Spiral outward gently. Watch the coffee expand and bubble as CO2 escapes. Wait <strong className="text-chemex-primary font-medium">45 seconds</strong>.
                                            </p>
                                        </div>
                                        <div className="w-full md:w-48 aspect-square shrink-0 bg-[#f4f2f0] dark:bg-[#2c2018] rounded-xl flex items-center justify-center border border-[#e6e0db] dark:border-[#3e2c22]">
                                            <span className="material-symbols-outlined text-6xl text-chemex-primary/80">water_drop</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            {/* Step 3 */}
                            <div className="relative mb-16 group step-item">
                                <div className="hidden md:flex absolute -left-12 top-0 size-8 bg-white dark:bg-[#2c2018] border border-chemex-primary text-chemex-primary rounded-full items-center justify-center font-bold z-10 shadow-sm">3</div>
                                <div className="md:ml-8">
                                    <div className="flex flex-col md:flex-row gap-6 items-start">
                                        <div className="flex-1">
                                            <div className="flex items-center gap-3 mb-3">
                                                <span className="md:hidden flex size-6 bg-chemex-primary text-white rounded-full items-center justify-center text-xs font-bold">3</span>
                                                <h3 className="text-3xl font-display font-bold text-[#181411] dark:text-white">The Pour</h3>
                                            </div>
                                            <p className="text-lg leading-relaxed text-[#5c4d43] dark:text-[#d0c0b0] mb-4">
                                                Begin pouring in a steady, circular motion, starting from the center and spiraling out towards the edge of the slurry, but avoid pouring directly on the filter walls.
                                            </p>
                                            <p className="text-lg leading-relaxed text-[#5c4d43] dark:text-[#d0c0b0]">
                                                Pour until you reach 600g total weight. Keep the water level consistent. The stream should be gentle enough to agitate the grounds but not aggressive.
                                            </p>
                                        </div>
                                        <div className="w-full md:w-48 aspect-square shrink-0 bg-[#f4f2f0] dark:bg-[#2c2018] rounded-xl flex items-center justify-center border border-[#e6e0db] dark:border-[#3e2c22]">
                                            <span className="material-symbols-outlined text-6xl text-chemex-primary/80">cyclone</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            {/* Step 4 */}
                            <div className="relative mb-16 group step-item">
                                <div className="hidden md:flex absolute -left-12 top-0 size-8 bg-white dark:bg-[#2c2018] border border-chemex-primary text-chemex-primary rounded-full items-center justify-center font-bold z-10 shadow-sm">4</div>
                                <div className="md:ml-8">
                                    <div className="flex flex-col md:flex-row gap-6 items-start">
                                        <div className="flex-1">
                                            <div className="flex items-center gap-3 mb-3">
                                                <span className="md:hidden flex size-6 bg-chemex-primary text-white rounded-full items-center justify-center text-xs font-bold">4</span>
                                                <h3 className="text-3xl font-display font-bold text-[#181411] dark:text-white">Serving</h3>
                                            </div>
                                            <p className="text-lg leading-relaxed text-[#5c4d43] dark:text-[#d0c0b0] mb-4">
                                                Once the drip slows to a stop, remove the filter and discard the grounds (they're great for compost!).
                                            </p>
                                            <p className="text-lg leading-relaxed text-[#5c4d43] dark:text-[#d0c0b0]">
                                                Give the Chemex a gentle swirl to aerate the coffee and mix the brew, ensuring a consistent flavor from the first cup to the last. Pour into your favorite mug and enjoy.
                                            </p>
                                        </div>
                                        <div className="w-full md:w-48 aspect-square shrink-0 bg-[#f4f2f0] dark:bg-[#2c2018] rounded-xl flex items-center justify-center border border-[#e6e0db] dark:border-[#3e2c22]">
                                            <span className="material-symbols-outlined text-6xl text-chemex-primary/80">emoji_food_beverage</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/* Pro Tip Box */}
                        <div className="md:ml-8 mt-12 bg-chemex-primary/5 border border-chemex-primary/20 rounded-xl p-6 flex gap-4 items-start">
                            <span className="material-symbols-outlined text-chemex-primary text-3xl shrink-0">tips_and_updates</span>
                            <div>
                                <h4 className="font-bold text-lg text-[#181411] dark:text-white mb-2 font-display italic">Barista's Note</h4>
                                <p className="text-[#5c4d43] dark:text-[#d0c0b0]">
                                    If your brew time is under 3:30 minutes, try a finer grind next time. If it takes longer than 5:00 minutes, coarsen your grind. Taste is king—adjust to your preference.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
                {/* Related Guides */}
                <section className="mt-24 border-t border-[#e6e0db] dark:border-[#3e2c22] pt-12">
                    <div className="flex justify-between items-end mb-8">
                        <div>
                            <h2 className="text-3xl font-display font-bold italic text-[#181411] dark:text-white">More Rituals</h2>
                            <p className="text-[#897261] dark:text-[#a89080] mt-2">Explore other brewing methods.</p>
                        </div>
                        <Link className="text-chemex-primary font-bold hover:underline hidden sm:block" to="/brewing-guide">View all guides</Link>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <Link className="group block" to="#">
                            <div className="aspect-[4/3] rounded-lg overflow-hidden mb-4 relative">
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors z-10"></div>
                                <img alt="French press coffee plunger on a wooden table with morning light" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" data-alt="French press coffee maker sitting on a rustic wooden table" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDUTBtoigUFGpcwJT_eqefWvMz8OrgC3FjOX2r1iggiTPilg6kau2H2BT1NFH3Yxq0b7Xqzkgb9I4eraV3XX1a8agNevCjlYa8sajJQvHjVeQQ8kQw5HyfKkvNX_-xPyhF4gmFymTi-1d4H64JkfRK_Dx2lwyL7ucrDKR4Gx565B_WkBKjFrqE69WYag9hSQBAzyxC5gXTDdS_ToNyQ6PHSdaYr5PkNYuPlAas1SqZgEtAXTZnNYkSESwuXPl-s0RsZ5N_EQlx9h0A" />
                            </div>
                            <h3 className="text-xl font-bold text-[#181411] dark:text-white group-hover:text-chemex-primary transition-colors">The French Press</h3>
                            <p className="text-sm text-[#897261] dark:text-[#a89080]">Full immersion for a bold body.</p>
                        </Link>
                        <Link className="group block" to="#">
                            <div className="aspect-[4/3] rounded-lg overflow-hidden mb-4 relative">
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors z-10"></div>
                                <img alt="Hario V60 pour over dripper with white paper filter and coffee grounds" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" data-alt="Ceramic V60 dripper sitting on top of a glass carafe" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD8VnmwwjeuF7c4s3xWxZzIoJ_StMS4__bfSW8vf94ScQMEipjOAckYxymNYPaiOIWePMs24bE-Z_rBHXyT0SDITxFtt0x22eoAOuW37Q16BVCSTphZiLimJfd6Al1h742820X-jZnDXz7Nvqm1-bmLOgAlst0k9ApiW5o_pAayHF7PnHyFwfKlZ5-l9MPI8ZWvrG7oD3AooyRbBdAlGJEGyY1UqDdlbiY36n4PYrSQ3mgAVVBjooSW01Jsp1rjaxYm6ATL3qJUMaw" />
                            </div>
                            <h3 className="text-xl font-bold text-[#181411] dark:text-white group-hover:text-chemex-primary transition-colors">V60 Pour Over</h3>
                            <p className="text-sm text-[#897261] dark:text-[#a89080]">Precision brewing for bright acidity.</p>
                        </Link>
                        <Link className="group block" to="#">
                            <div className="aspect-[4/3] rounded-lg overflow-hidden mb-4 relative">
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors z-10"></div>
                                <img alt="AeroPress coffee maker parts laid out on a clean surface" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" data-alt="AeroPress brewing device set up for brewing" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAEO-O-1HN7rAS-AOv7zQZFQT1dot0fcBu-YcRQfnb75Z4-LWmryc49Z4Q2_OIfEe_8k24Fn3CcF8BtzDcG690meMs83A__eELr1xNsFjcAKrHCVJvJX-JxXiTsdYKJPIbvkulE7hGQjtXaVsuMH3F2tKOnQC0qQGEu1288-KMsNyZZSu0Vkzs6VcpmVaRlviwaomdvYvtG4yS62VqCDw_UrYXx4FBSQD3xJu2Z6vhXUxKSYqpLuqaTLIWlsyLZneNeG6xQAS_-E3Y" />
                            </div>
                            <h3 className="text-xl font-bold text-[#181411] dark:text-white group-hover:text-chemex-primary transition-colors">The AeroPress</h3>
                            <p className="text-sm text-[#897261] dark:text-[#a89080]">Versatile and quick extraction.</p>
                        </Link>
                    </div>
                </section>
            </main>
            {/* Footer */}
            <footer className="border-t border-[#e6e0db] dark:border-[#3e2c22] bg-chemex-bg-light dark:bg-chemex-bg-dark py-12 px-10">
                <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
                    <div className="flex flex-col items-center md:items-start gap-4">
                        <div className="flex items-center gap-2 text-[#181411] dark:text-[#f4f2f0]">
                            <span className="material-symbols-outlined text-chemex-primary">coffee_maker</span>
                            <span className="text-lg font-bold italic">The Coffee Archive</span>
                        </div>
                        <p className="text-sm text-[#897261] dark:text-[#a89080] max-w-xs text-center md:text-left">
                            Dedicated to the art and science of brewing the perfect cup.
                        </p>
                    </div>
                    <div className="flex gap-8 text-[#181411] dark:text-[#f4f2f0]">
                        <Link className="hover:text-chemex-primary transition-colors" to="/story">About</Link>
                        <Link className="hover:text-chemex-primary transition-colors" to="/shop">Shop</Link>
                        <Link className="hover:text-chemex-primary transition-colors" to="/contact">Contact</Link>
                        <Link className="hover:text-chemex-primary transition-colors" to="#">Privacy</Link>
                    </div>
                    <div className="flex gap-4">
                        <Link className="size-10 rounded-full bg-[#e6e0db] dark:bg-[#3e2c22] flex items-center justify-center text-[#181411] dark:text-[#f4f2f0] hover:bg-chemex-primary hover:text-white transition-colors" to="#">
                            <svg fill="currentColor" height="20" viewBox="0 0 24 24" width="20"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"></path></svg>
                        </Link>
                        <Link className="size-10 rounded-full bg-[#e6e0db] dark:bg-[#3e2c22] flex items-center justify-center text-[#181411] dark:text-[#f4f2f0] hover:bg-chemex-primary hover:text-white transition-colors" to="#">
                            <svg fill="currentColor" height="20" viewBox="0 0 24 24" width="20"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.85-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"></path></svg>
                        </Link>
                    </div>
                </div>
            </footer>
        </div>
    )
}
