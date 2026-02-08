
import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useMobileMenu } from '../context/MobileMenuContext';
import MagneticButton from '../components/MagneticButton';

gsap.registerPlugin(ScrollTrigger);

export default function ProductDetails() {
    const { openMenu } = useMobileMenu();
    const mainRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.product-image', {
                opacity: 0,
                x: -30,
                duration: 1,
                ease: 'power3.out',
                delay: 0.2
            });

            gsap.from('.product-info', {
                opacity: 0,
                x: 30,
                duration: 1,
                ease: 'power3.out',
                delay: 0.4
            });

            gsap.from('.brew-step', {
                scrollTrigger: {
                    trigger: '.brewing-section',
                    start: 'top 80%',
                },
                y: 30,
                opacity: 0,
                duration: 0.8,
                stagger: 0.1,
                ease: 'power2.out'
            });

        }, mainRef);
        return () => ctx.revert();
    }, []);

    return (
        <div ref={mainRef} className="bg-background-light dark:bg-background-dark text-heritage-text dark:text-heritage-cream antialiased min-h-screen flex flex-col font-display">
            {/* TopNavBar */}
            <header className="sticky top-0 z-50 flex items-center justify-between whitespace-nowrap border-b border-solid border-b-[#e6e3db] bg-background-light dark:bg-background-dark dark:border-b-stone-800 px-6 py-4 lg:px-12">
                <div className="flex items-center gap-8">
                    <div className="flex items-center gap-4 text-heritage-text dark:text-white">
                        <span className="material-symbols-outlined text-3xl text-shop-primary">coffee_maker</span>
                        <h2 className="text-xl font-bold italic tracking-wide">Heritage Coffee Co.</h2>
                    </div>
                    <nav className="hidden md:flex items-center gap-9">
                        <Link className="text-heritage-text dark:text-stone-300 hover:text-shop-primary transition-colors text-sm font-medium" to="/shop">Shop</Link>
                        <Link className="text-heritage-text dark:text-stone-300 hover:text-shop-primary transition-colors text-sm font-medium" to="#">Subscriptions</Link>
                        <Link className="text-heritage-text dark:text-stone-300 hover:text-shop-primary transition-colors text-sm font-medium" to="/brewing-guide">Brew Guides</Link>
                        <Link className="text-heritage-text dark:text-stone-300 hover:text-shop-primary transition-colors text-sm font-medium" to="/story">Our Story</Link>
                    </nav>
                </div>
                <div className="flex items-center gap-6">
                    <button className="hidden lg:flex items-center justify-center text-heritage-text dark:text-stone-300 hover:text-shop-primary">
                        <span className="material-symbols-outlined">search</span>
                    </button>
                    <div className="flex gap-4">
                        <Link to="/cart" className="relative flex items-center justify-center text-heritage-text dark:text-stone-300 hover:text-shop-primary">
                            <span className="material-symbols-outlined">shopping_bag</span>
                            <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-shop-primary text-[10px] font-bold text-white">2</span>
                        </Link>
                        <button className="hidden md:flex items-center justify-center text-heritage-text dark:text-stone-300 hover:text-shop-primary">
                            <span className="material-symbols-outlined">person</span>
                        </button>
                        <button className="md:hidden flex items-center justify-center text-heritage-text dark:text-stone-300" onClick={openMenu}>
                            <span className="material-symbols-outlined">menu</span>
                        </button>
                    </div>
                </div>
            </header>

            <main className="flex-grow">
                <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-8 lg:py-16">
                    {/* Breadcrumbs */}
                    <div className="flex items-center gap-2 mb-8 text-sm">
                        <Link className="text-heritage-muted hover:text-heritage-brown dark:text-stone-400 dark:hover:text-stone-200" to="/shop">Shop</Link>
                        <span className="text-heritage-muted dark:text-stone-500">/</span>
                        <Link className="text-heritage-muted hover:text-heritage-brown dark:text-stone-400 dark:hover:text-stone-200" to="/shop">Blends</Link>
                        <span className="text-heritage-muted dark:text-stone-500">/</span>
                        <span className="text-heritage-text font-medium border-b border-shop-primary dark:text-shop-primary">Heritage Blend No. 19</span>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 xl:gap-20">
                        {/* Product Image Column */}
                        <div className="lg:col-span-7 flex flex-col gap-6 product-image">
                            <div className="relative w-full aspect-[4/5] bg-[#eceae5] dark:bg-stone-800 rounded-lg overflow-hidden group shadow-sm">
                                {/* Main Product Image */}
                                <img alt="Vintage style coffee bag on a marble table with scattered beans" className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105" data-alt="Vintage style coffee bag on a marble table with scattered beans" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBFYaFtlnmaw-mAYzmKOt8FYPWiLj9M92CDkHiFSe2ai64GAZ865klnws_Xgx6tCsnTQypKW5HOvSIzvtP0P2oMVN584mAwftCvy-RBiLqpDDjLlIenK5eQgtj1u1yXmRLPaDGOi-VznE9RXJtcIjlIuQ_iNdoquBzYRNri9J3qv5XpC6DardQbZTKzYtd8Rv5ohsz7WYYm9c9HVXk2dVw9fdFJ4X65GpGJTzhjk297jGuoRPJtyeAhY1Dkgw8eBTzLP0uop6vbV2g" />
                                <div className="absolute top-6 left-6 bg-white/90 dark:bg-black/80 backdrop-blur-sm px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest text-heritage-brown dark:text-shop-primary border border-stone-200 dark:border-stone-700">
                                    Bestseller
                                </div>
                            </div>
                            {/* Thumbnails */}
                            <div className="grid grid-cols-3 gap-4">
                                <div className="aspect-square bg-[#eceae5] dark:bg-stone-800 rounded-lg overflow-hidden cursor-pointer border-2 border-shop-primary">
                                    <img alt="Coffee bag closeup" className="w-full h-full object-cover hover:opacity-80 transition-opacity" data-alt="Coffee bag closeup" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAeks57gOpZqGPVhZ7yTzTeqbJ_r7nnZCdarHPIzVruXcBb2pUBU3ZJmt3Psn2WDrtQz6s4_Uo9zjlCKcT1fq4wgR_swgt5GUX2BhQiga4h3RN8jZHoshgQs6xQA0dnSsP7ay0wJXjCijAnERwAYLLyi-72SSBNInmlqJruToT7n7lqb3IEZDKOsQlz0P1zOWBjJxyAUT0zEtmLevcDVmaeIJ0-T3o-HgytBjYg3S45HVROxlhfpyXgk2bi_ER1QBS16lKq_S5r_NQ" />
                                </div>
                                <div className="aspect-square bg-[#eceae5] dark:bg-stone-800 rounded-lg overflow-hidden cursor-pointer border border-transparent hover:border-stone-300 dark:hover:border-stone-600">
                                    <img alt="Pouring coffee beans into a grinder" className="w-full h-full object-cover hover:opacity-80 transition-opacity" data-alt="Pouring coffee beans into a grinder" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDobWeeGud4MuSvJe1gZkpIbdvOyO2s_EdGI9_YZtBB8wIpDcZD9CbtSF49ZHlE_p7oXSbsSBVUndVRbRuTbPq2sjWwdrxI3Tetrv3sAHBRdf8wMbZAOY8QFY6ZdyLL3tmG_fpw1NIDGlHUABbkvstcnVcs7MOts58xZ53wGm6orDRRNZ8_vIzo5cfqGbXPsIJsxvypk4uGf8-onSgnRGxE3omn4r7uwrk3QP77evXoBBau2PP_1DTeyT7KWRw7Vindd5hC8Y96lCQ" />
                                </div>
                                <div className="aspect-square bg-[#eceae5] dark:bg-stone-800 rounded-lg overflow-hidden cursor-pointer border border-transparent hover:border-stone-300 dark:hover:border-stone-600">
                                    <img alt="Freshly brewed coffee in a glass cup" className="w-full h-full object-cover hover:opacity-80 transition-opacity" data-alt="Freshly brewed coffee in a glass cup" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCi9H5IQvSde-2Q_ASGFtHd4bpC9jEoYQjhLJQjAz7oKeONvFgu2sBawRI6zPpYA_gEFxS0D8bjdzRETLWWHY9B59e1qCG7JA_IYIHL__7oc7zZOlOx236lpvUsSld5WaChqYJPC_Ig0PaGl_ugFXe__VuiBcQJkth0HBZLASY6u5e4uD8Qrsu1E56rlR9HyfUQWz7xuQ_n6ZuR8CYIWk4zxyoW3Zs67u1AsEIVQeiZ6lE-1rbSr29tND1tVGX6eUax19-fHVf_Z2M" />
                                </div>
                            </div>
                        </div>

                        {/* Product Details Column */}
                        <div className="lg:col-span-5 flex flex-col h-full product-info">
                            <div className="sticky top-24 space-y-8">
                                {/* Header Info */}
                                <div className="border-b border-dashed border-stone-300 dark:border-stone-700 pb-6">
                                    <div className="flex justify-between items-start mb-2">
                                        <h1 className="text-4xl md:text-5xl font-display font-medium text-heritage-text dark:text-white leading-tight">
                                            Heritage Blend <span className="italic text-3xl md:text-4xl text-heritage-muted dark:text-stone-400 block mt-1">No. 19</span>
                                        </h1>
                                        <span className="material-symbols-outlined text-2xl text-heritage-muted cursor-pointer hover:text-shop-primary">favorite</span>
                                    </div>
                                    <p className="text-lg text-heritage-muted dark:text-stone-400 font-light mt-4 leading-relaxed">
                                        A timeless roast for the discerning palate. Rich, full-bodied, and roasted to perfection in small batches.
                                    </p>
                                    <div className="mt-6 flex items-baseline gap-3">
                                        <span className="text-3xl font-bold text-heritage-text dark:text-white">$24.00</span>
                                        <span className="text-sm text-heritage-muted dark:text-stone-500 font-medium">/ 12oz Bag</span>
                                    </div>
                                </div>

                                {/* Tasting Notes */}
                                <div className="space-y-4">
                                    <h3 className="text-sm uppercase tracking-widest font-bold text-heritage-muted dark:text-stone-500">Tasting Notes</h3>
                                    <div className="flex flex-wrap gap-3">
                                        <div className="flex items-center gap-2 bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-full px-4 py-2">
                                            <span className="material-symbols-outlined text-heritage-brown dark:text-shop-primary text-sm">cookie</span>
                                            <span className="text-sm font-medium">Dark Chocolate</span>
                                        </div>
                                        <div className="flex items-center gap-2 bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-full px-4 py-2">
                                            <span className="material-symbols-outlined text-heritage-brown dark:text-shop-primary text-sm">forest</span>
                                            <span className="text-sm font-medium">Toasted Hazelnut</span>
                                        </div>
                                        <div className="flex items-center gap-2 bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-full px-4 py-2">
                                            <span className="material-symbols-outlined text-heritage-brown dark:text-shop-primary text-sm">grass</span>
                                            <span className="text-sm font-medium">Dried Fig</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Roast & Origin Grid */}
                                <div className="grid grid-cols-2 gap-6 py-2">
                                    <div>
                                        <h3 className="text-sm uppercase tracking-widest font-bold text-heritage-muted dark:text-stone-500 mb-3">Roast Level</h3>
                                        <div aria-label="Roast level 4 out of 5" className="flex items-center gap-1.5">
                                            <div className="h-2.5 w-full rounded-full bg-heritage-brown dark:bg-shop-primary"></div>
                                            <div className="h-2.5 w-full rounded-full bg-heritage-brown dark:bg-shop-primary"></div>
                                            <div className="h-2.5 w-full rounded-full bg-heritage-brown dark:bg-shop-primary"></div>
                                            <div className="h-2.5 w-full rounded-full bg-heritage-brown dark:bg-shop-primary"></div>
                                            <div className="h-2.5 w-full rounded-full bg-stone-200 dark:bg-stone-700"></div>
                                        </div>
                                        <p className="text-xs mt-2 text-right font-medium text-heritage-text dark:text-stone-300">Medium-Dark</p>
                                    </div>
                                    <div className="space-y-1">
                                        <h3 className="text-sm uppercase tracking-widest font-bold text-heritage-muted dark:text-stone-500 mb-2">Origin Details</h3>
                                        <p className="text-sm flex justify-between"><span className="text-heritage-muted dark:text-stone-500">Region:</span> <span className="font-medium">Ethiopia, Yirgacheffe</span></p>
                                        <p className="text-sm flex justify-between"><span class="text-heritage-muted dark:text-stone-500">Process:</span> <span class="font-medium">Washed</span></p>
                                        <p className="text-sm flex justify-between"><span class="text-heritage-muted dark:text-stone-500">Altitude:</span> <span class="font-medium">2100m</span></p>
                                    </div>
                                </div>

                                {/* Grind Selection */}
                                <div className="space-y-4">
                                    <div className="flex justify-between items-center">
                                        <h3 className="text-sm uppercase tracking-widest font-bold text-heritage-muted dark:text-stone-500">Grind Size</h3>
                                        <Link className="text-xs text-heritage-brown dark:text-shop-primary underline decoration-1 underline-offset-2" to="/brewing-guide">Grind Guide</Link>
                                    </div>
                                    <div className="grid grid-cols-2 gap-3">
                                        <label className="cursor-pointer relative group">
                                            <input defaultChecked className="peer sr-only" name="grind" type="radio" />
                                            <div className="p-3 border rounded-lg border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-800 hover:border-heritage-brown dark:hover:border-shop-primary peer-checked:border-heritage-brown dark:peer-checked:border-shop-primary peer-checked:bg-heritage-cream dark:peer-checked:bg-stone-700 transition-all flex flex-col gap-1">
                                                <span className="material-symbols-outlined text-heritage-muted dark:text-stone-400 peer-checked:text-heritage-brown dark:peer-checked:text-shop-primary">grain</span>
                                                <span className="text-sm font-bold">Whole Bean</span>
                                            </div>
                                        </label>
                                        <label className="cursor-pointer relative group">
                                            <input className="peer sr-only" name="grind" type="radio" />
                                            <div className="p-3 border rounded-lg border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-800 hover:border-heritage-brown dark:hover:border-shop-primary peer-checked:border-heritage-brown dark:peer-checked:border-shop-primary peer-checked:bg-heritage-cream dark:peer-checked:bg-stone-700 transition-all flex flex-col gap-1">
                                                <span className="material-symbols-outlined text-heritage-muted dark:text-stone-400 peer-checked:text-heritage-brown dark:peer-checked:text-shop-primary">water_drop</span>
                                                <span className="text-sm font-bold">Drip</span>
                                            </div>
                                        </label>
                                        <label className="cursor-pointer relative group">
                                            <input className="peer sr-only" name="grind" type="radio" />
                                            <div className="p-3 border rounded-lg border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-800 hover:border-heritage-brown dark:hover:border-shop-primary peer-checked:border-heritage-brown dark:peer-checked:border-shop-primary peer-checked:bg-heritage-cream dark:peer-checked:bg-stone-700 transition-all flex flex-col gap-1">
                                                <span className="material-symbols-outlined text-heritage-muted dark:text-stone-400 peer-checked:text-heritage-brown dark:peer-checked:text-shop-primary">coffee</span>
                                                <span className="text-sm font-bold">French Press</span>
                                            </div>
                                        </label>
                                        <label className="cursor-pointer relative group">
                                            <input className="peer sr-only" name="grind" type="radio" />
                                            <div className="p-3 border rounded-lg border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-800 hover:border-heritage-brown dark:hover:border-shop-primary peer-checked:border-heritage-brown dark:peer-checked:border-shop-primary peer-checked:bg-heritage-cream dark:peer-checked:bg-stone-700 transition-all flex flex-col gap-1">
                                                <span className="material-symbols-outlined text-heritage-muted dark:text-stone-400 peer-checked:text-heritage-brown dark:peer-checked:text-shop-primary">local_cafe</span>
                                                <span className="text-sm font-bold">Espresso</span>
                                            </div>
                                        </label>
                                    </div>
                                </div>

                                {/* Action Buttons */}
                                <div className="pt-4 flex flex-col gap-3">
                                    <MagneticButton>
                                        <button className="w-full bg-heritage-brown hover:bg-[#2c2317] dark:bg-shop-primary dark:hover:bg-yellow-500 text-shop-primary dark:text-heritage-brown font-display font-bold text-lg py-4 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2 group">
                                            <span>Add to Bag</span>
                                            <span className="w-1 h-1 bg-current rounded-full mx-2"></span>
                                            <span>$24.00</span>
                                            <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
                                        </button>
                                    </MagneticButton>
                                    <p className="text-center text-xs text-heritage-muted dark:text-stone-500 mt-2">Free shipping on orders over $50. Roasted fresh weekly.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Brewing Section */}
                    <section className="mt-20 lg:mt-32 border-t border-stone-200 dark:border-stone-800 pt-16 brewing-section">
                        <div className="flex flex-col md:flex-row gap-12 items-center">
                            <div className="md:w-1/3">
                                <span className="text-shop-primary font-bold tracking-wider uppercase text-sm mb-2 block">Perfect Cup</span>
                                <h2 className="text-3xl md:text-4xl font-display font-bold text-heritage-text dark:text-white mb-4">Brewing Recommendations</h2>
                                <p className="text-heritage-muted dark:text-stone-400 leading-relaxed mb-6">
                                    To truly unlock the dried fig and toasted hazelnut notes of Blend No. 19, we recommend a pour-over method. The slower extraction highlights the complex acidity and heavy body.
                                </p>
                                <Link className="inline-flex items-center text-heritage-brown dark:text-shop-primary font-bold hover:underline decoration-2 underline-offset-4" to="/brewing-guide">
                                    View Full Brew Guide <span className="material-symbols-outlined text-sm ml-1">open_in_new</span>
                                </Link>
                            </div>
                            <div className="md:w-2/3 grid grid-cols-1 sm:grid-cols-3 gap-6 w-full">
                                {/* Step 1 */}
                                <div className="bg-white dark:bg-stone-800 p-6 rounded-xl border border-stone-100 dark:border-stone-700 shadow-sm flex flex-col items-center text-center gap-3 hover:border-shop-primary/30 transition-colors brew-step">
                                    <div className="w-12 h-12 rounded-full bg-heritage-cream dark:bg-stone-700 flex items-center justify-center text-heritage-brown dark:text-shop-primary mb-2">
                                        <span className="material-symbols-outlined">thermostat</span>
                                    </div>
                                    <h4 className="font-bold text-lg">Temperature</h4>
                                    <p className="text-sm text-heritage-muted dark:text-stone-400">200°F - 205°F<br />Just off boil</p>
                                </div>
                                {/* Step 2 */}
                                <div className="bg-white dark:bg-stone-800 p-6 rounded-xl border border-stone-100 dark:border-stone-700 shadow-sm flex flex-col items-center text-center gap-3 hover:border-shop-primary/30 transition-colors brew-step">
                                    <div className="w-12 h-12 rounded-full bg-heritage-cream dark:bg-stone-700 flex items-center justify-center text-heritage-brown dark:text-shop-primary mb-2">
                                        <span className="material-symbols-outlined">scale</span>
                                    </div>
                                    <h4 className="font-bold text-lg">Ratio</h4>
                                    <p className="text-sm text-heritage-muted dark:text-stone-400">1:16 Ratio<br />22g Coffee / 350g Water</p>
                                </div>
                                {/* Step 3 */}
                                <div className="bg-white dark:bg-stone-800 p-6 rounded-xl border border-stone-100 dark:border-stone-700 shadow-sm flex flex-col items-center text-center gap-3 hover:border-shop-primary/30 transition-colors brew-step">
                                    <div className="w-12 h-12 rounded-full bg-heritage-cream dark:bg-stone-700 flex items-center justify-center text-heritage-brown dark:text-shop-primary mb-2">
                                        <span className="material-symbols-outlined">schedule</span>
                                    </div>
                                    <h4 className="font-bold text-lg">Time</h4>
                                    <p className="text-sm text-heritage-muted dark:text-stone-400">3:00 - 3:30<br />Total brew time</p>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            </main>

            <footer className="bg-white dark:bg-stone-900 border-t border-stone-200 dark:border-stone-800 py-12 mt-12">
                <div className="max-w-[1440px] mx-auto px-6 lg:px-12 flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="flex items-center gap-2 text-heritage-text dark:text-white">
                        <span className="material-symbols-outlined text-2xl text-shop-primary">coffee_maker</span>
                        <span className="font-bold italic text-lg">Heritage Coffee Co.</span>
                    </div>
                    <p className="text-sm text-heritage-muted dark:text-stone-500">© 2024 Heritage Coffee Co. All rights reserved.</p>
                </div>
            </footer>
        </div>
    )
}
