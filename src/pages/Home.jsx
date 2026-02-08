import { Link } from 'react-router-dom';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useMobileMenu } from '../context/MobileMenuContext';
import MagneticButton from '../components/MagneticButton';

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
    const { openMenu } = useMobileMenu();
    const mainRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Hero Animations
            const tl = gsap.timeline();
            tl.from('.hero-text-1', {
                y: 50,
                opacity: 0,
                duration: 1,
                ease: 'power3.out'
            })
                .from('.hero-text-2', {
                    y: 50,
                    opacity: 0,
                    duration: 1,
                    ease: 'power3.out',
                    delay: -0.8
                })
                .from('.hero-desc', {
                    y: 30,
                    opacity: 0,
                    duration: 0.8,
                    ease: 'power3.out',
                    delay: -0.6
                })
                .from('.hero-btn', {
                    y: 20,
                    opacity: 0,
                    duration: 0.6,
                    stagger: 0.2,
                    ease: 'power2.out',
                    delay: -0.4
                });

            // Features Grid
            gsap.from('.feature-item', {
                scrollTrigger: {
                    trigger: '.features-grid',
                    start: 'top 80%',
                },
                y: 40,
                opacity: 0,
                duration: 0.8,
                stagger: 0.2,
                ease: 'power2.out'
            });

            // Heritage Difference Section
            gsap.from('.heritage-text', {
                scrollTrigger: {
                    trigger: '.heritage-section',
                    start: 'top 70%',
                },
                x: -50,
                opacity: 0,
                duration: 1,
                ease: 'power3.out'
            });

            gsap.from('.heritage-image', {
                scrollTrigger: {
                    trigger: '.heritage-section',
                    start: 'top 70%',
                },
                x: 50,
                opacity: 0,
                duration: 1,
                ease: 'power3.out',
                delay: 0.2
            });

            // Signature Blends
            gsap.from('.blend-card', {
                scrollTrigger: {
                    trigger: '.blends-grid',
                    start: 'top 75%',
                },
                y: 60,
                opacity: 0,
                duration: 0.8,
                stagger: 0.15,
                ease: 'power2.out'
            });

            // Newsletter
            gsap.from('.newsletter-content', {
                scrollTrigger: {
                    trigger: '.newsletter-section',
                    start: 'top 80%',
                },
                y: 40,
                opacity: 0,
                duration: 0.8,
                ease: 'power2.out'
            });

        }, mainRef);

        return () => ctx.revert();
    }, []);

    return (
        <div ref={mainRef} className="bg-background-light dark:bg-background-dark font-display text-[#111418] dark:text-white overflow-x-hidden">
            <div className="vintage-texture"></div>
            <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root">
                <div className="layout-container flex h-full grow flex-col">
                    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-background-dark/80 border-b border-[#38292b]">
                        <div className="layout-content-container flex flex-col max-w-[1200px] mx-auto w-full">
                            <div className="flex items-center justify-between whitespace-nowrap px-4 md:px-10 py-4">
                                <Link to="/" className="flex items-center gap-3 text-white">
                                    <div className="size-8 text-primary">
                                        <span className="material-symbols-outlined !text-3xl">coffee_maker</span>
                                    </div>
                                    <h2 className="text-white text-2xl font-bold tracking-tight italic">Heritage Coffee</h2>
                                </Link>
                                <div className="hidden md:flex flex-1 justify-end gap-8 items-center">
                                    <nav className="flex items-center gap-8">
                                        <Link className="text-[#e8e4e4] hover:text-primary transition-colors text-base font-medium" to="/shop">Shop</Link>
                                        <Link className="text-[#e8e4e4] hover:text-primary transition-colors text-base font-medium" to="/story">Our Story</Link>
                                        <Link className="text-[#e8e4e4] hover:text-primary transition-colors text-base font-medium" to="#">Wholesale</Link>
                                        <Link className="text-[#e8e4e4] hover:text-primary transition-colors text-base font-medium" to="#">Journal</Link>
                                    </nav>
                                    <div className="flex items-center gap-4 border-l border-[#38292b] pl-8">
                                        <Link to="/contact" className="text-white hover:text-primary">
                                            <span className="material-symbols-outlined">person</span>
                                        </Link>
                                        <Link to="/cart" className="relative flex cursor-pointer items-center justify-center text-white hover:text-primary transition-colors">
                                            <span className="material-symbols-outlined">shopping_bag</span>
                                            <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-white">2</span>
                                        </Link>
                                    </div>
                                </div>
                                <button className="md:hidden text-white" onClick={openMenu}>
                                    <span className="material-symbols-outlined">menu</span>
                                </button>
                            </div>
                        </div>
                    </header>
                    <main className="flex-1">
                        <div className="w-full relative min-h-[600px] flex items-center justify-center overflow-hidden">
                            <div
                                className="absolute inset-0 z-0 bg-cover bg-center"
                                data-alt="Dark moody close up of pour over coffee brewing"
                                data-scroll
                                data-scroll-speed="-0.5"
                                style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDW83LqQbwLmMQfbPtf1YHCyzMhLReP5Ydx6c4ZVdoImO9mqDHW0pIesMy-InkWUpGHEBzndUpAtsvMkIqn-1yqlQID77y3TM-wTKbQoVmd3POZsq2Qxa8nM0lroSFsQzGC0QAtsa80-8Xn0uj1Qv7lq_dU8Uh8D6ewOI64J0N9RZsj1CHLP8NAX-s1Oa3wTjEsudu_3P9Dc0ZHrXHtHs8X82g-OIl9FtOnUyUU2foHbXoikZRhgkaGwjccAfQyjACKfrIzWfz7zQw")' }}
                            >
                            </div>
                            <div className="absolute inset-0 z-10 bg-gradient-to-t from-background-dark via-background-dark/60 to-transparent"></div>
                            <div className="absolute inset-0 z-10 bg-black/40"></div>
                            <div className="relative z-20 layout-content-container flex flex-col max-w-[960px] px-4 md:px-10 w-full text-center">
                                <span className="hero-text-1 text-accent-gold uppercase tracking-[0.2em] text-sm font-semibold mb-4 block">Est. 1920</span>
                                <h1 className="hero-text-2 text-white text-5xl md:text-7xl font-medium italic leading-tight mb-6 drop-shadow-lg">
                                    Timeless Taste <br /> in Every Pour
                                </h1>
                                <p className="hero-desc text-[#e0e0e0] text-lg md:text-xl font-light leading-relaxed max-w-2xl mx-auto mb-10 font-body">
                                    Small-batch artisan roasts inspired by a century of tradition. Experience the depth of true vintage coffee, roasted with patience and passion.
                                </p>
                                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                    <MagneticButton className="hero-btn">
                                        <Link to="/shop" className="flex items-center justify-center rounded-lg h-12 px-8 bg-primary hover:bg-primary/90 transition-colors text-white text-base font-bold tracking-wide shadow-lg shadow-primary/20">
                                            Explore Blends
                                        </Link>
                                    </MagneticButton>
                                    <MagneticButton className="hero-btn">
                                        <Link to="/story" className="flex items-center justify-center rounded-lg h-12 px-8 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 transition-colors text-white text-base font-medium tracking-wide">
                                            Our Story
                                        </Link>
                                    </MagneticButton>
                                </div>
                            </div>
                        </div>
                        <div className="w-full border-b border-[#38292b] bg-paper-dark">
                            <div className="features-grid max-w-[1200px] mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-[#38292b]">
                                <div className="feature-item flex flex-col items-center gap-2 px-4">
                                    <span className="material-symbols-outlined text-accent-gold text-3xl mb-1">workspace_premium</span>
                                    <h3 className="text-white text-lg font-bold italic">Premium Sourcing</h3>
                                    <p className="text-[#b89da2] text-sm font-body">Beans selected from the top 1% of global harvests.</p>
                                </div>
                                <div className="feature-item flex flex-col items-center gap-2 px-4 pt-6 md:pt-0">
                                    <span className="material-symbols-outlined text-accent-gold text-3xl mb-1">local_fire_department</span>
                                    <h3 className="text-white text-lg font-bold italic">Small Batch Roasted</h3>
                                    <p className="text-[#b89da2] text-sm font-body">Roasted daily in vintage cast-iron drums.</p>
                                </div>
                                <div className="feature-item flex flex-col items-center gap-2 px-4 pt-6 md:pt-0">
                                    <span className="material-symbols-outlined text-accent-gold text-3xl mb-1">eco</span>
                                    <h3 className="text-white text-lg font-bold italic">Sustainably Crafted</h3>
                                    <p className="text-[#b89da2] text-sm font-body">Ethical partnerships with generational farmers.</p>
                                </div>
                            </div>
                        </div>
                        <div className="heritage-section w-full bg-background-dark py-20 px-4">
                            <div className="max-w-[1100px] mx-auto flex flex-col md:flex-row gap-12 items-center">
                                <div className="heritage-text w-full md:w-1/2 flex flex-col gap-6">
                                    <span className="text-primary font-bold tracking-widest uppercase text-xs">Since 1920</span>
                                    <h2 className="text-white text-4xl md:text-5xl font-medium italic leading-tight">
                                        The Heritage <br /> Difference
                                    </h2>
                                    <div className="w-16 h-1 bg-accent-gold/50 rounded-full"></div>
                                    <p className="text-[#d1d1d1] text-lg leading-relaxed font-body">
                                        In an age of instant gratification, we choose patience. We source the finest beans from around the globe and roast them in small batches using restored vintage equipment to preserve the authentic flavors of a bygone era.
                                    </p>
                                    <p className="text-[#9ca3af] font-body">
                                        Every cup tells a story of craftsmanship, dedication, and a century-long pursuit of the perfect roast.
                                    </p>
                                    <Link to="/story" className="inline-flex items-center text-accent-gold hover:text-white transition-colors mt-2 font-medium gap-2 group">
                                        Read our full history
                                        <span className="material-symbols-outlined text-sm transition-transform group-hover:translate-x-1">arrow_forward</span>
                                    </Link>
                                </div>
                                <div className="heritage-image w-full md:w-1/2 relative">
                                    <div className="absolute -top-4 -left-4 w-full h-full border border-primary/30 rounded-lg z-0"></div>
                                    <div className="relative z-10 rounded-lg overflow-hidden shadow-2xl aspect-[4/3]" data-scroll data-scroll-speed="0.1">
                                        <img
                                            alt="Vintage coffee roasting machine with beans"
                                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                                            data-alt="Vintage cast iron coffee roaster detail"
                                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAw1BnaJxMKhbV5psinz4-Cw8UDn7HKuHOWdph_1m1UtwvEOIn5-sbXJv0CQse5aiJyzHZf4y_z6k7Ou8wVDBU2H_FVbAw-_YmaGSQjXfzvbEikCXychXvcp_TNR4GYpaJJe_3NgmJF8irj0RwhvNQ1cstBnaTw2QWKtVBnupEVn_Qcjk-n3vvQ_73xCM_8847wFe3PrnNOjPUJgTjsZs7qF5tL-8gZQKFFSx_9g200KOz9wSnqkXXw5hbJ2z0tRu2a8UD7_89o5O0"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="w-full bg-paper-dark py-24 px-4 relative overflow-hidden">
                            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
                            <div className="max-w-[1200px] mx-auto relative z-10">
                                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                                    <div>
                                        <h2 className="text-white text-3xl md:text-4xl font-medium italic mb-2">Signature Blends</h2>
                                        <p className="text-[#9ca3af] font-body">Masterfully curated for the discerning palate.</p>
                                    </div>
                                    <Link to="/shop" className="text-white hover:text-primary transition-colors text-sm font-bold uppercase tracking-wider border-b border-primary pb-1">View All Roasts</Link>
                                </div>
                                <div className="blends-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                                    <div className="blend-card group flex flex-col gap-4">
                                        <div className="relative w-full aspect-[3/4] bg-[#2a2022] rounded-lg overflow-hidden border border-[#38292b] group-hover:border-primary/50 transition-colors">
                                            <img
                                                alt="Dark roast coffee beans in bag"
                                                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                                                data-alt="Dark roast coffee bag aesthetic shot"
                                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuACUcGdfEHKV0v5KpKfdbRIBSezi0hjwm4cmctM3Zdi-VzJ60e8c2jQTdLUxVsHkzh8vNqKoHf68XFDtmr1oz2oAyd35kii78Gen_stsn1r83hr72sjApNzK7ni6Ubow_nWcVN-7sJBXDce-aLj6RLplEebj8PQLbhFc6QSuJdbyQeYhAtc6vZWOsTOJK3_oI1myM7J4vLIXQU4DzCq3bRbY3eD8COaKVQqhVsi8Uefl43mghT13Jyjn3lQ9JuHjXIkVF_h4ReJsuY"
                                            />
                                            <div className="absolute bottom-4 right-4">
                                                <Link to="/cart" className="bg-primary text-white p-3 rounded-full shadow-lg hover:bg-red-700 transition-transform hover:scale-110 active:scale-95 flex items-center justify-center">
                                                    <span className="material-symbols-outlined text-xl">add_shopping_cart</span>
                                                </Link>
                                            </div>
                                            <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-sm px-3 py-1 rounded text-xs text-white uppercase tracking-wider font-bold">
                                                Best Seller
                                            </div>
                                        </div>
                                        <div>
                                            <div className="flex justify-between items-start mb-1">
                                                <h3 className="text-white text-xl font-medium italic group-hover:text-primary transition-colors">The 1920 Espresso</h3>
                                                <span className="text-white font-bold font-body">$18.00</span>
                                            </div>
                                            <p className="text-[#b89da2] text-sm font-body mb-2">Dark Roast • Rich, Chocolatey, Bold</p>
                                            <div className="flex gap-1">
                                                <span className="w-2 h-2 rounded-full bg-accent-gold"></span>
                                                <span className="w-2 h-2 rounded-full bg-accent-gold"></span>
                                                <span className="w-2 h-2 rounded-full bg-accent-gold"></span>
                                                <span className="w-2 h-2 rounded-full bg-accent-gold"></span>
                                                <span className="w-2 h-2 rounded-full bg-[#38292b]"></span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="blend-card group flex flex-col gap-4">
                                        <div className="relative w-full aspect-[3/4] bg-[#2a2022] rounded-lg overflow-hidden border border-[#38292b] group-hover:border-primary/50 transition-colors">
                                            <img
                                                alt="Medium roast coffee beans aesthetic"
                                                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                                                data-alt="Medium roast coffee packaging shot"
                                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuD74UQP-dztq7QTrq4qYuUZsSYNo4vpaynruLAbIdRj94n1mgKlCbeGJCnjyampSpBMpD-LZzQogXvoNQ7caj0SwFIPa1DyhpYHRwLRLWqGeshD0c939Nbv6SwxhR1ewpBgfpfU_Hbv9irucUpIJ53qqgxIRvu1MyxnCErEx0lNnmghQBltzhkH1F7zbnqSSXeAwhxqDyY6SLobqQbKjgjGU4hYhJF-r9nbd_7hvp7urzgtppiU50HyBW7LqAoHXKUtqfWTYq3zStk"
                                            />
                                            <div className="absolute bottom-4 right-4">
                                                <Link to="/cart" className="bg-white text-background-dark hover:bg-gray-100 p-3 rounded-full shadow-lg transition-transform hover:scale-110 active:scale-95 flex items-center justify-center">
                                                    <span className="material-symbols-outlined text-xl">add_shopping_cart</span>
                                                </Link>
                                            </div>
                                        </div>
                                        <div>
                                            <div className="flex justify-between items-start mb-1">
                                                <h3 className="text-white text-xl font-medium italic group-hover:text-primary transition-colors">Velvet Midnight</h3>
                                                <span className="text-white font-bold font-body">$16.50</span>
                                            </div>
                                            <p className="text-[#b89da2] text-sm font-body mb-2">Medium-Dark • Smooth, Berry notes</p>
                                            <div className="flex gap-1">
                                                <span className="w-2 h-2 rounded-full bg-accent-gold"></span>
                                                <span className="w-2 h-2 rounded-full bg-accent-gold"></span>
                                                <span className="w-2 h-2 rounded-full bg-accent-gold"></span>
                                                <span className="w-2 h-2 rounded-full bg-[#38292b]"></span>
                                                <span className="w-2 h-2 rounded-full bg-[#38292b]"></span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="blend-card group flex flex-col gap-4">
                                        <div className="relative w-full aspect-[3/4] bg-[#2a2022] rounded-lg overflow-hidden border border-[#38292b] group-hover:border-primary/50 transition-colors">
                                            <img
                                                alt="Light roast coffee beans packaging"
                                                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                                                data-alt="Light roast floral coffee packaging"
                                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAeH_0Vpp6sHtskUrc6h7MfAcADzn-DzamF5IGnWb-MpLCtP7ansfZbM9_8PxK_kixCtUrLvDrEA-wafsE3T7yUNCD5F2WXTExYmJSiWR2d_eDn-_ant9RPM8QvFQokKIMYsUb5AsDujL50QoiSqkW66Aw8vwTRFDuFbQOF-ylmX4b5B_v3nnuABsP1Ks3fzAeV_jVKhTWPrxX00uF8M3y75nib1YNL40D3steOl0zduZjW2xmkBH5QuV8IWTG0KzxhHPitYEtLVDk"
                                            />
                                            <div className="absolute bottom-4 right-4">
                                                <Link to="/cart" className="bg-white text-background-dark hover:bg-gray-100 p-3 rounded-full shadow-lg transition-transform hover:scale-110 active:scale-95 flex items-center justify-center">
                                                    <span className="material-symbols-outlined text-xl">add_shopping_cart</span>
                                                </Link>
                                            </div>
                                        </div>
                                        <div>
                                            <div className="flex justify-between items-start mb-1">
                                                <h3 className="text-white text-xl font-medium italic group-hover:text-primary transition-colors">Highland Gold</h3>
                                                <span className="text-white font-bold font-body">$19.00</span>
                                            </div>
                                            <p className="text-[#b89da2] text-sm font-body mb-2">Light Roast • Floral, Citrus, Bright</p>
                                            <div className="flex gap-1">
                                                <span className="w-2 h-2 rounded-full bg-accent-gold"></span>
                                                <span className="w-2 h-2 rounded-full bg-accent-gold"></span>
                                                <span className="w-2 h-2 rounded-full bg-[#38292b]"></span>
                                                <span className="w-2 h-2 rounded-full bg-[#38292b]"></span>
                                                <span className="w-2 h-2 rounded-full bg-[#38292b]"></span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="newsletter-section w-full bg-background-dark py-20 border-t border-[#38292b]">
                            <div className="newsletter-content max-w-[720px] mx-auto px-4 text-center">
                                <span className="material-symbols-outlined text-primary text-4xl mb-6">mail</span>
                                <h2 className="text-white text-3xl md:text-4xl font-medium italic mb-4">Join the Heritage Club</h2>
                                <p className="text-[#9ca3af] mb-8 font-body">Subscribe for early access to limited vintage roasts, brewing guides, and exclusive member pricing.</p>
                                <div className="flex flex-col sm:flex-row gap-3">
                                    <input className="flex-1 bg-white/5 border border-[#38292b] text-white rounded-lg px-4 h-12 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary font-body" placeholder="Enter your email address" type="email" />
                                    <button className="h-12 px-6 bg-primary hover:bg-primary/90 text-white font-bold rounded-lg transition-colors whitespace-nowrap">Subscribe</button>
                                </div>
                            </div>
                        </div>
                    </main>
                    <footer className="bg-[#110c0d] border-t border-[#38292b] py-12 px-4">
                        <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
                            <div className="flex flex-col gap-4">
                                <Link to="/" className="flex items-center gap-2 text-white">
                                    <div className="size-6 text-primary">
                                        <span className="material-symbols-outlined">coffee_maker</span>
                                    </div>
                                    <h3 className="text-lg font-bold italic">Heritage Coffee</h3>
                                </Link>
                                <p className="text-[#71717a] text-sm font-body leading-relaxed">
                                    Crafting exceptional coffee experiences since 1920. Rooted in tradition, roasted for today.
                                </p>
                            </div>
                            <div className="flex flex-col gap-4">
                                <h4 className="text-white font-bold text-sm uppercase tracking-wider">Shop</h4>
                                <div className="flex flex-col gap-2 text-[#9ca3af] text-sm font-body">
                                    <Link className="hover:text-primary transition-colors" to="/shop">All Coffee</Link>
                                    <Link className="hover:text-primary transition-colors" to="/shop">Equipment</Link>
                                    <Link className="hover:text-primary transition-colors" to="/shop">Merchandise</Link>
                                    <Link className="hover:text-primary transition-colors" to="/shop">Gift Cards</Link>
                                </div>
                            </div>
                            <div className="flex flex-col gap-4">
                                <h4 className="text-white font-bold text-sm uppercase tracking-wider">Company</h4>
                                <div className="flex flex-col gap-2 text-[#9ca3af] text-sm font-body">
                                    <Link className="hover:text-primary transition-colors" to="/story">Our Story</Link>
                                    <Link className="hover:text-primary transition-colors" to="/story">Sustainability</Link>
                                    <Link className="hover:text-primary transition-colors" to="/contact">Careers</Link>
                                    <Link className="hover:text-primary transition-colors" to="/contact">Contact</Link>
                                </div>
                            </div>
                            <div className="flex flex-col gap-4">
                                <h4 className="text-white font-bold text-sm uppercase tracking-wider">Social</h4>
                                <div className="flex gap-4">
                                    <a className="text-[#9ca3af] hover:text-white transition-colors" href="#">
                                        <span className="sr-only">Instagram</span>
                                        <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"></path></svg>
                                    </a>
                                    <a className="text-[#9ca3af] hover:text-white transition-colors" href="#">
                                        <span className="sr-only">Twitter</span>
                                        <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"></path></svg>
                                    </a>
                                    <a className="text-[#9ca3af] hover:text-white transition-colors" href="#">
                                        <span className="sr-only">Facebook</span>
                                        <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.791-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"></path></svg>
                                    </a>
                                </div>
                            </div>
                        </div>
                        <div className="max-w-[1200px] mx-auto px-4 py-8 border-t border-[#38292b] flex flex-col md:flex-row justify-between items-center gap-4 text-[#52525b] text-xs font-body">
                            <p>© 2024 Heritage Coffee Co. All rights reserved.</p>
                            <div className="flex gap-6">
                                <Link className="hover:text-[#71717a]" to="#">Privacy Policy</Link>
                                <Link className="hover:text-[#71717a]" to="#">Terms of Service</Link>
                            </div>
                        </div>
                    </footer>
                </div>
            </div>
        </div>
    )
}
