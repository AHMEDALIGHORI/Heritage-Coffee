
import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useMobileMenu } from '../context/MobileMenuContext';
import MagneticButton from '../components/MagneticButton';

gsap.registerPlugin(ScrollTrigger);

export default function History() {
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

            // Timeline Items
            const timelineItems = gsap.utils.toArray('.timeline-item');
            timelineItems.forEach((item, index) => {
                gsap.from(item, {
                    scrollTrigger: {
                        trigger: item,
                        start: 'top 80%',
                    },
                    y: 50,
                    opacity: 0,
                    duration: 0.8,
                    ease: 'power2.out'
                });
            });

            // Facts Stagger
            gsap.from('.fact-card', {
                scrollTrigger: {
                    trigger: '.facts-grid',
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
        <div ref={mainRef} className="bg-background-light dark:bg-background-dark font-display text-gray-900 dark:text-[#e6d0d4] antialiased overflow-x-hidden selection:bg-primary selection:text-white">
            <div className="relative flex min-h-screen w-full flex-col">
                {/* Header */}
                <header className="sticky top-0 z-50 flex items-center justify-between whitespace-nowrap border-b border-solid border-[#38292b]/50 bg-[#181112]/95 backdrop-blur-md px-6 py-4 lg:px-10">
                    <div className="flex items-center gap-8">
                        <div className="flex items-center gap-3 text-white">
                            <div className="size-8 text-primary">
                                <span className="material-symbols-outlined text-3xl">coffee</span>
                            </div>
                            <h2 className="text-white text-xl font-bold leading-tight tracking-wide font-display">Coffee Chronicles</h2>
                        </div>
                        <div className="hidden lg:flex items-center gap-8">
                            <Link className="text-gray-300 hover:text-primary transition-colors text-sm font-medium leading-normal" to="/shop">Shop</Link>
                            <Link className="text-gray-300 hover:text-primary transition-colors text-sm font-medium leading-normal" to="#">Subscription</Link>
                            <Link className="text-white text-sm font-medium leading-normal border-b-2 border-primary pb-0.5" to="/history">History</Link>
                            <Link className="text-gray-300 hover:text-primary transition-colors text-sm font-medium leading-normal" to="/brewing-guide">Brew Guides</Link>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <button className="text-gray-300 hover:text-white">
                            <span className="material-symbols-outlined">search</span>
                        </button>
                        <div className="h-4 w-px bg-[#38292b]"></div>
                        <Link to="/cart" className="relative text-gray-300 hover:text-white">
                            <span className="material-symbols-outlined">shopping_bag</span>
                            <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-white">2</span>
                        </Link>
                        <button className="hidden sm:flex h-9 items-center justify-center rounded-lg bg-[#38292b] px-4 text-sm font-bold text-white transition-colors hover:bg-[#4a3639]">
                            Login
                        </button>
                        <button className="md:hidden text-white" onClick={openMenu}>
                            <span className="material-symbols-outlined">menu</span>
                        </button>
                    </div>
                </header>
                <main className="flex-1">
                    {/* Hero Section */}
                    <section className="relative flex min-h-[85vh] flex-col items-center justify-center overflow-hidden px-4 py-20 text-center">
                        {/* Background with overlay */}
                        <div className="absolute inset-0 z-0" data-scroll data-scroll-speed="-0.5">
                            <img alt="Vintage coffee beans and antique grinder on dark wood" className="h-full w-full object-cover opacity-40" data-alt="Close up of dark roasted coffee beans with cinematic lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDdH_prmMBz_6IAuDdQ4Ujoi2Ha2X6PchEJUK6N0t1zFFJ0GBhaNrxeW4D_au_P2l3xuudIykneFKdw24aztRdq11sz88BdT06yGgUQwlWKv8ngofY-74lWObozctJImOaXq_Nbg7G0BcS8cV60JDKP-JA8sLiJJVTpGJGtCw-sSQrecYJk-pseJTPc-vJBxEe5Tz_eUkkRMsQKbm5Dyv_zucACuhV0QByGOlCaPQk6RLM7Rnj9f_LJ-Tf1ZCOzCox7QPCGtQtoQNo" />
                            <div className="absolute inset-0 bg-gradient-to-b from-[#181112] via-[#181112]/80 to-[#181112]"></div>
                            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20"></div>
                        </div>
                        <div className="relative z-10 max-w-4xl space-y-6 hero-content">
                            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-primary/30 bg-primary/10 text-primary backdrop-blur-sm">
                                <span className="material-symbols-outlined text-3xl">history_edu</span>
                            </div>
                            <h1 className="font-display text-5xl font-black tracking-tight text-white sm:text-7xl md:leading-[1.1]">
                                A Journey Through <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-600">Coffee History</span>
                            </h1>
                            <p className="mx-auto max-w-2xl text-lg text-gray-300/90 font-light leading-relaxed">
                                From the ancient highlands of Ethiopia to the bustling cafés of Paris, trace the bean that sparked revolutions, fueled enlightenment, and changed the world forever.
                            </p>
                            <div className="pt-8">
                                <MagneticButton>
                                    <a className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-primary px-8 py-3 text-sm font-bold text-white transition-all hover:bg-red-700 hover:ring-4 hover:ring-primary/20" href="#timeline-start">
                                        <span>Begin the Journey</span>
                                        <span className="material-symbols-outlined transition-transform group-hover:translate-y-1">arrow_downward</span>
                                    </a>
                                </MagneticButton>
                            </div>
                        </div>
                        {/* Scroll Indicator */}
                        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-gray-500">
                            <span className="material-symbols-outlined">keyboard_double_arrow_down</span>
                        </div>
                    </section>
                    {/* Introduction Quote */}
                    <section className="relative bg-[#1f1618] py-24 px-6 border-y border-[#38292b]">
                        <div className="mx-auto max-w-3xl text-center">
                            <span className="material-symbols-outlined text-4xl text-primary mb-6">format_quote</span>
                            <p className="text-2xl font-serif italic leading-relaxed text-history-gold">
                                "Coffee is the common man's gold, and like gold, it brings to every person the feeling of luxury and nobility."
                            </p>
                            <p className="mt-4 text-sm font-medium uppercase tracking-widest text-gray-500">— Sheik-Abd-al-Kadir (1587)</p>
                        </div>
                    </section>
                    {/* Timeline Section */}
                    <section className="relative overflow-hidden py-24 md:py-32" id="timeline-start">
                        {/* Center Line */}
                        <div className="absolute left-4 md:left-1/2 top-0 h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-primary/50 to-transparent"></div>
                        <div className="container mx-auto max-w-6xl px-4">
                            {/* Era 1: Ethiopia */}
                            <div className="group relative mb-24 grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-16 items-center timeline-item">
                                {/* Dot */}
                                <div className="absolute left-4 md:left-1/2 top-0 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full border-4 border-[#181112] bg-primary shadow-[0_0_20px_rgba(207,23,54,0.5)] z-10 mt-1 md:mt-0"></div>
                                {/* Content */}
                                <div className="pl-12 md:pl-0 md:text-right md:pr-12">
                                    <span className="mb-2 block text-sm font-bold uppercase tracking-widest text-primary">850 CE</span>
                                    <h3 className="mb-4 font-display text-4xl font-bold text-white">The Legend of Kaldi</h3>
                                    <p className="text-gray-400 leading-relaxed">
                                        High in the Ethiopian plateau, a goat herder named Kaldi noticed his flock dancing with unusual energy after eating red berries from a certain shrub. He tried the berries himself and felt a renewed vigor. The legend of coffee was born in the misty forests of Kaffa.
                                    </p>
                                    <div className="mt-6 flex flex-wrap gap-2 md:justify-end">
                                        <span className="rounded-full bg-[#38292b] px-3 py-1 text-xs font-medium text-[#b89da2]">Ethiopian Highlands</span>
                                        <span className="rounded-full bg-[#38292b] px-3 py-1 text-xs font-medium text-[#b89da2]">Discovery</span>
                                    </div>
                                </div>
                                {/* Image */}
                                <div className="pl-12 md:pl-12">
                                    <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-[#38292b] bg-[#2a1e21] shadow-2xl transition-transform duration-500 group-hover:scale-[1.02]">
                                        <img alt="Coffee cherries growing on a branch in Ethiopia" className="h-full w-full object-cover sepia-[.25]" data-alt="Red coffee cherries on a branch with green leaves" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC1_5kkwN_tiJktDUaM6XaBrG_2xPFYVY4TjXczwJ89mAWQps_2xKxP6LP3HFPD_lX9JBfhFavSs3-KfOSBPGJcF2g20XOfAdxNPJVArhXJl1JUPv3mdv7WSrU0PzveGb5bUN-5Phu7vx9E1hWLCBQLn8yRDtTe62mT8BqR8okFC2GxzgG49VJqfw5_VClehITC3JndTZ9AEcy9EfPKPzQnBN8Z9_4-BLDwaOI0Du5p6PotdDml2EGczyYNtZDcb3zqjkeiCi3BHRQ" />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                                        <div className="absolute bottom-4 left-4 text-white/80 text-xs italic">Ancient forests of Kaffa</div>
                                    </div>
                                </div>
                            </div>
                            {/* Era 2: Yemen & Sufi */}
                            <div className="group relative mb-24 grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-16 items-center timeline-item">
                                <div className="absolute left-4 md:left-1/2 top-0 flex h-6 w-6 -translate-x-1/2 items-center justify-center rounded-full border-4 border-[#181112] bg-[#533c40] transition-colors group-hover:bg-primary z-10 mt-1 md:mt-0"></div>
                                {/* Image (Left on desktop) */}
                                <div className="order-2 pl-12 md:order-1 md:pl-0 md:pr-12">
                                    <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-[#38292b] bg-[#2a1e21] shadow-2xl transition-transform duration-500 group-hover:scale-[1.02]">
                                        <img alt="Traditional arabic coffee pot and cups" className="h-full w-full object-cover opacity-80" data-alt="Vintage brass coffee pot with ornate designs" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC7rKAf4f3Bc-YC9iwXQxQvW3ywSC3JsFb2wGmS4WnWxiE_3vjC9UQ8z7bQoiTMe_QYKCwomai-T6hJExw_ruSeodLb2RMM3wCWp5bsG518wdAj-weelz6QPENEVPEiJKd8xjPSu2AIsVG9CtDvkDYpP9yPyLz6tBi2vDpE1Gen3-WzDi7kYpign7-MrSDJJCwbf_XSB4FpnyL8Q4KTa6ArjWvqaiGovtUdS1rOCD-5uPQfbMPBy_HdFSp8O1DA9Q-xuk-BgJkluZM" />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                                    </div>
                                </div>
                                {/* Content (Right on desktop) */}
                                <div className="order-1 pl-12 md:order-2 md:pl-12">
                                    <span class="mb-2 block text-sm font-bold uppercase tracking-widest text-primary">15th Century</span>
                                    <h3 className="mb-4 font-display text-4xl font-bold text-white">The Wine of Araby</h3>
                                    <p className="text-gray-400 leading-relaxed">
                                        By the 15th century, coffee cultivation reached Yemen. Sufi monks drank the dark brew to stay awake during night-long prayers. It became known as "Qahwa," the wine of Islam. From here, it began its journey across the Arabian Peninsula to Mecca and Cairo.
                                    </p>
                                    <div className="mt-6 flex flex-wrap gap-2">
                                        <span className="rounded-full bg-[#38292b] px-3 py-1 text-xs font-medium text-[#b89da2]">Yemen</span>
                                        <span className="rounded-full bg-[#38292b] px-3 py-1 text-xs font-medium text-[#b89da2]">Monasteries</span>
                                    </div>
                                </div>
                            </div>
                            {/* Era 3: Europe */}
                            <div className="group relative mb-24 grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-16 items-center timeline-item">
                                <div className="absolute left-4 md:left-1/2 top-0 flex h-6 w-6 -translate-x-1/2 items-center justify-center rounded-full border-4 border-[#181112] bg-[#533c40] transition-colors group-hover:bg-primary z-10 mt-1 md:mt-0"></div>
                                <div className="pl-12 md:pl-0 md:text-right md:pr-12">
                                    <span className="mb-2 block text-sm font-bold uppercase tracking-widest text-primary">1600s</span>
                                    <h3 className="mb-4 font-display text-4xl font-bold text-white">Arrival in Europe</h3>
                                    <p className="text-gray-400 leading-relaxed">
                                        Despite initial suspicion—some priests called it the "bitter invention of Satan"—Pope Clement VIII tasted coffee and famously blessed it. Coffee houses sprang up in Venice, London, and Paris, becoming hubs for intellectual exchange, aptly named "Penny Universities."
                                    </p>
                                    <div className="mt-6 flex flex-wrap gap-2 md:justify-end">
                                        <span className="rounded-full bg-[#38292b] px-3 py-1 text-xs font-medium text-[#b89da2]">Venice</span>
                                        <span className="rounded-full bg-[#38292b] px-3 py-1 text-xs font-medium text-[#b89da2]">Enlightenment</span>
                                    </div>
                                </div>
                                <div className="pl-12 md:pl-12">
                                    <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-[#38292b] bg-[#2a1e21] shadow-2xl transition-transform duration-500 group-hover:scale-[1.02]">
                                        <img alt="Old European street cafe scene painting style" className="h-full w-full object-cover grayscale opacity-70 contrast-125" data-alt="Vintage sketch of a busy 17th century European street" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCPm_ov7B8ILdLsLF1gXl0o6I49BU9nzfKPhai6YmV-_PCKvWQU0irujtxgMfOxpZF3tjSViE_OUWUZeGz2x0UyJdn3c3FRVPA0gI-5ZTTDZ8UjOAQmwc6OQqbFmZGUttxv8pWC5MOGT8xR-HYl8cEX21M5ruBpJWajBxtMEV9O7n2frWcSmUOyb0Mlbj15insIWhucycYdDv7apwrys_utd-H1o6vuYq4HTOIyMMkUQ20NeV-5bycpwrpwljSyVhFxCmOimUC-KE4" />
                                        <div className="absolute inset-0 bg-sepia mix-blend-overlay"></div>
                                        <div className="absolute bottom-4 left-4 text-white/80 text-xs italic">The first coffee houses of Venice</div>
                                    </div>
                                </div>
                            </div>
                            {/* Era 4: Modern */}
                            <div className="group relative mb-12 grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-16 items-center timeline-item">
                                <div className="absolute left-4 md:left-1/2 top-0 flex h-6 w-6 -translate-x-1/2 items-center justify-center rounded-full border-4 border-[#181112] bg-[#533c40] transition-colors group-hover:bg-primary z-10 mt-1 md:mt-0"></div>
                                <div className="order-2 pl-12 md:order-1 md:pl-0 md:pr-12">
                                    <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-[#38292b] bg-[#2a1e21] shadow-2xl transition-transform duration-500 group-hover:scale-[1.02]">
                                        <img alt="Modern pour over coffee brewing" className="h-full w-full object-cover" data-alt="Barista pouring hot water into a v60 dripper" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBhGLYccMNS-CLEtY-Bz7vzwwSN4FM6bEzSURz_cx9g-lohEe-5B3niNEJAfrXX9ErzqKfrKtMEPbtrz6NYGf8bN2kn9Qc6xke_750svg-4elRQlgSPOwcqtiy0w5qq7h3m_GULYayDBONva4FHSnAQvk00FophnL9ZlCbuRhHbDIO_oDHTXF4CZ237yDqrP8TEO0w1yDOYLDNI_okuKOGFGRdyMpP-kOfDJVREe8v8UxjNMZZqDYiuZ5SCgRxxuVibIwjhmTcbwTM" />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                                    </div>
                                </div>
                                <div className="order-1 pl-12 md:order-2 md:pl-12">
                                    <span className="mb-2 block text-sm font-bold uppercase tracking-widest text-primary">Today</span>
                                    <h3 className="mb-4 font-display text-4xl font-bold text-white">The Third Wave</h3>
                                    <p className="text-gray-400 leading-relaxed">
                                        Coffee is no longer just a commodity; it is an artisanal culinary experience. The Third Wave movement emphasizes the origin of the bean, lighter roasts to preserve unique flavor profiles, and scientific precision in brewing. We are in the golden age of coffee.
                                    </p>
                                    <div className="mt-6 flex flex-wrap gap-2">
                                        <span className="rounded-full bg-[#38292b] px-3 py-1 text-xs font-medium text-[#b89da2]">Specialty</span>
                                        <span className="rounded-full bg-[#38292b] px-3 py-1 text-xs font-medium text-[#b89da2]">Artisanal</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                    {/* Did you know interactive section */}
                    <section className="bg-[#211719] py-20 px-4">
                        <div className="container mx-auto max-w-6xl">
                            <div className="mb-12 flex flex-col gap-4 text-center">
                                <h2 className="font-display text-4xl font-bold text-white md:text-5xl">Curiosities & Facts</h2>
                                <p className="text-gray-400 mx-auto max-w-xl">Little known facts from the archives of coffee history.</p>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 facts-grid">
                                {/* Fact Card 1 */}
                                <div className="group relative overflow-hidden rounded-xl bg-[#2a1e21] p-8 transition-all hover:-translate-y-1 hover:bg-[#322427] hover:shadow-xl border border-[#38292b] fact-card">
                                    <div className="absolute right-0 top-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                                        <span className="material-symbols-outlined text-8xl">gavel</span>
                                    </div>
                                    <h4 className="text-xl font-bold text-white mb-3 font-display">Banned 5 Times</h4>
                                    <p className="text-sm text-gray-400 leading-relaxed">
                                        Throughout history, leaders in Mecca, Venice, Prussia, and Sweden tried to ban coffee. In Sweden, they even conducted twin experiments to prove it was poison (it wasn't).
                                    </p>
                                </div>
                                {/* Fact Card 2 */}
                                <div className="group relative overflow-hidden rounded-xl bg-[#2a1e21] p-8 transition-all hover:-translate-y-1 hover:bg-[#322427] hover:shadow-xl border border-[#38292b] fact-card">
                                    <div className="absolute right-0 top-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                                        <span className="material-symbols-outlined text-8xl">attach_money</span>
                                    </div>
                                    <h4 className="text-xl font-bold text-white mb-3 font-display">Second to Oil</h4>
                                    <p className="text-sm text-gray-400 leading-relaxed">
                                        Coffee is one of the most traded commodities in the world, second only to crude oil. It fuels the global economy as much as it fuels our mornings.
                                    </p>
                                </div>
                                {/* Fact Card 3 */}
                                <div className="group relative overflow-hidden rounded-xl bg-[#2a1e21] p-8 transition-all hover:-translate-y-1 hover:bg-[#322427] hover:shadow-xl border border-[#38292b] fact-card">
                                    <div className="absolute right-0 top-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                                        <span className="material-symbols-outlined text-8xl">sports_score</span>
                                    </div>
                                    <h4 className="text-xl font-bold text-white mb-3 font-display">The First Webcam</h4>
                                    <p className="text-sm text-gray-400 leading-relaxed">
                                        The first webcam was invented at the University of Cambridge solely to check if the coffee pot in the Trojan Room was full or empty without leaving their desks.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </section>
                    {/* Map / Location Section */}
                    <section className="relative py-24 bg-[#181112]">
                        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAb6eMGCyMhNu99EYYPpg28KIKAFEQ28BznlvJX2Lv7gjezsYZCpaEID5nqSQowLE6_UMwkEFB7eZQ67o8OjY1S4MIArf6xKleMSZfrpjTXoISmaU50Y8AEQTEwKRqtJN1qHT96Hw30s7eJRNyLYJyMcZ7Ll_Z3ktnD8T7G7NIO1yVGQ8VhhfaufioSPcGWXCMEAJW6R6J0SOz7Wor0IHibXvpyU4GgKg4OjrcY5QNgpOttnvps5EL4jmCurLO-xFT7hbOdNFQSCWo')" }}></div>
                        <div className="container mx-auto px-6 max-w-5xl relative z-10">
                            <div className="flex flex-col md:flex-row gap-12 items-center">
                                <div className="flex-1 space-y-6">
                                    <h2 className="font-display text-4xl font-bold text-white leading-tight">Origins of the Bean</h2>
                                    <p className="text-gray-400">
                                        While history began in Ethiopia, today the "Bean Belt" spans the globe between the Tropics of Cancer and Capricorn. Each region imparts distinct flavors—from the fruity acidity of Africa to the nutty sweetness of Latin America.
                                    </p>
                                    <Link className="inline-flex items-center text-primary font-bold hover:underline gap-1" to="/shop">
                                        Explore our Single Origins
                                        <span className="material-symbols-outlined text-sm">arrow_forward</span>
                                    </Link>
                                </div>
                                <div className="flex-1 w-full">
                                    <div className="relative w-full aspect-video rounded-xl overflow-hidden shadow-2xl border border-[#38292b] group">
                                        <img alt="World map with vintage texture" className="w-full h-full object-cover sepia-[.3] opacity-60 group-hover:scale-105 transition-transform duration-700" data-alt="Vintage style world map on textured paper" data-location="World Map" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCPoSPg8S0mw84p3_ZP8EzsAUgedveO8bq3Hrdt7w2wmQfO82T9k2Pb6vkCiNbEyJRd3PGFb7uC1h3QiwjyHgPpntoupO_ZsjsgqOgUn4D6tg5N9MvG3q_VBGF-ntGsf5OH97i7NT3mPFEKtG1jllmpUQ-vRNM-hcP4QWBeVp2BP-5r-3QJhu81uIiqJr6MDj56OuPhI2r87LJQmSTDcEKDT99cK6LBlj8HUAs-_00a2nDve2FbBCqxT_xP-uxIt5Pwn9BboCFavRY" />
                                        {/* Interactive Points (Decorative) */}
                                        <div className="absolute top-[45%] left-[52%] group/point cursor-pointer">
                                            <div className="w-3 h-3 bg-primary rounded-full animate-ping absolute"></div>
                                            <div className="w-3 h-3 bg-primary rounded-full relative border-2 border-[#181112]"></div>
                                            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-black/90 text-white text-xs px-2 py-1 rounded opacity-0 group-hover/point:opacity-100 whitespace-nowrap transition-opacity pointer-events-none">Ethiopia</div>
                                        </div>
                                        <div className="absolute top-[55%] left-[28%] group/point cursor-pointer">
                                            <div className="w-3 h-3 bg-white/50 rounded-full relative border-2 border-[#181112] hover:bg-primary transition-colors"></div>
                                            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-black/90 text-white text-xs px-2 py-1 rounded opacity-0 group-hover/point:opacity-100 whitespace-nowrap transition-opacity pointer-events-none">Colombia</div>
                                        </div>
                                        <div className="absolute top-[60%] left-[80%] group/point cursor-pointer">
                                            <div className="w-3 h-3 bg-white/50 rounded-full relative border-2 border-[#181112] hover:bg-primary transition-colors"></div>
                                            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-black/90 text-white text-xs px-2 py-1 rounded opacity-0 group-hover/point:opacity-100 whitespace-nowrap transition-opacity pointer-events-none">Sumatra</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                    {/* CTA Footer Pre-cursor */}
                    <section className="relative flex flex-col items-center justify-center py-32 px-4 text-center overflow-hidden">
                        <div className="absolute inset-0 z-0">
                            <img alt="Coffee beans texture background" className="h-full w-full object-cover opacity-20" data-alt="Close up texture of roasted coffee beans" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBAzaz-2UxirjnF701Vxd8xHEfWX_Ma3gxLXVj7Heyn6XFPf1iYb1aLELAPFYZgrPAjjwnxGoF3z3echrTLNqCh5sSOKT9XN_v4x3ZKtLeht4K3DlHSuVlbk7aCWsErQ3AOwmZWCy6hIWtBgXbN8Z3l7Gab_UePZWOSwAbnQ6w9bFSpsqXueQnAJttJtEXIIKIlSDqM_OAfiqAKBEHDheds-J_GB-vk7YQ35VjmUNvRICILTGOkura70CN0Eq6BDqnM4B8MIqv0mOI" />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#181112] via-[#181112]/90 to-transparent"></div>
                        </div>
                        <div className="relative z-10 max-w-2xl space-y-8">
                            <span className="inline-block text-primary/80 font-bold tracking-[0.2em] text-sm uppercase">Taste the Legacy</span>
                            <h2 className="font-display text-5xl md:text-6xl font-black text-white">Experience History<br />in Every Cup</h2>
                            <p className="text-gray-400 text-lg">
                                We source the finest beans from historic regions to bring the legacy of coffee directly to your morning ritual.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                                <MagneticButton>
                                    <button className="flex min-w-[160px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-6 bg-primary text-white text-base font-bold leading-normal tracking-[0.015em] hover:bg-red-700 transition-colors shadow-lg shadow-primary/20">
                                        Shop Collections
                                    </button>
                                </MagneticButton>
                                <MagneticButton>
                                    <button className="flex min-w-[160px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-6 bg-transparent border border-[#533c40] text-white text-base font-bold leading-normal tracking-[0.015em] hover:bg-[#533c40]/30 transition-colors">
                                        Brew Guides
                                    </button>
                                </MagneticButton>
                            </div>
                        </div>
                    </section>
                </main>
                <footer className="border-t border-[#38292b] bg-[#120c0d] py-12 px-6 md:px-12">
                    <div className="container mx-auto max-w-6xl">
                        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-8">
                            <div className="flex items-center gap-3">
                                <span className="material-symbols-outlined text-primary text-2xl">coffee</span>
                                <span className="text-white font-display font-bold text-xl">Coffee Chronicles</span>
                            </div>
                            <div className="flex gap-8 text-sm text-gray-400">
                                <Link className="hover:text-primary transition-colors" to="/shop">Shop</Link>
                                <Link className="hover:text-primary transition-colors" to="/history">History</Link>
                                <Link className="hover:text-primary transition-colors" to="#">Blog</Link>
                                <Link className="hover:text-primary transition-colors" to="/contact">Contact</Link>
                            </div>
                        </div>
                        <div className="flex flex-col-reverse md:flex-row justify-between items-center border-t border-[#38292b] pt-8 gap-4">
                            <p className="text-xs text-gray-600">© 2023 Coffee Chronicles. Crafted for the love of the bean.</p>
                            <div className="flex gap-4">
                                <a className="text-gray-500 hover:text-white transition-colors" href="#"><span className="sr-only">Instagram</span><svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"></path></svg></a>
                                <a class="text-gray-500 hover:text-white transition-colors" href="#"><span class="sr-only">Twitter</span><svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"></path></svg></a>
                            </div>
                        </div>
                    </div>
                </footer>
            </div>
        </div>
    )
}
