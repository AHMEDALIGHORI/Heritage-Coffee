
import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import MagneticButton from '../components/MagneticButton';

export default function ShoppingBag() {
    const mainRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Drawn Slide In (using GSAP instead of CSS if we removed the class, but let's just animate contents)
            gsap.from('.cart-item', {
                x: 30,
                opacity: 0,
                duration: 0.6,
                stagger: 0.1,
                ease: 'power2.out',
                delay: 0.2
            });

            gsap.from('.cart-summary', {
                y: 20,
                opacity: 0,
                duration: 0.6,
                ease: 'power2.out',
                delay: 0.4
            });

        }, mainRef);
        return () => ctx.revert();
    }, []);

    return (
        <div ref={mainRef} className="font-display bg-gray-100 dark:bg-gray-900 h-screen overflow-hidden flex items-center justify-center relative">
            {/* Main Page Mock Content (Blurred Background) */}
            <div className="absolute inset-0 w-full h-full bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=2071&auto=format&fit=crop')" }}>
                <div className="absolute inset-0 bg-background-light/80 dark:bg-background-dark/90 backdrop-blur-sm"></div>
                {/* Mock Header behind overlay */}
                <header className="relative flex items-center justify-between px-10 py-5 border-b border-[#e5e7eb] dark:border-[#374151]">
                    <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-3xl text-coffee-brown dark:text-shop-primary">coffee</span>
                        <h1 className="text-2xl font-bold text-[#181611] dark:text-white">Vintage Coffee Co.</h1>
                    </div>
                </header>
            </div>

            {/* Overlay Backdrop */}
            <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 animate-fade-in"></div>

            {/* Shopping Bag Drawer */}
            <aside className="fixed top-0 right-0 h-full w-full max-w-[480px] bg-background-light dark:bg-background-dark shadow-2xl z-50 flex flex-col animate-slide-in border-l border-[#e5e5e0] dark:border-[#332f25]">
                {/* Decorative texture overlay */}
                <div className="absolute inset-0 pointer-events-none mix-blend-multiply dark:mix-blend-overlay opacity-50 z-0" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23noise)' opacity='0.08'/%3E%3C/svg%3E\")" }}></div>

                {/* Header */}
                <div className="relative z-10 flex items-center justify-between px-6 py-5 border-b border-[#e5e5e0] dark:border-[#332f25] bg-background-light/95 dark:bg-background-dark/95 backdrop-blur">
                    <h2 className="text-2xl font-bold text-[#181611] dark:text-white italic tracking-tight">Your Selection <span className="not-italic text-lg font-normal text-[#8a8060] ml-2">(3 items)</span></h2>
                    <button className="group p-2 rounded-full hover:bg-[#f0eee6] dark:hover:bg-[#2a261a] transition-colors duration-200">
                        <span className="material-symbols-outlined text-[#181611] dark:text-white group-hover:rotate-90 transition-transform duration-300">close</span>
                    </button>
                </div>

                {/* Scrollable Content */}
                <div className="relative z-10 flex-1 overflow-y-auto custom-scrollbar p-6 space-y-6">
                    {/* Item 1 */}
                    <div className="flex gap-4 group cart-item">
                        <div className="shrink-0 relative">
                            <div className="w-24 h-24 rounded-lg bg-cover bg-center shadow-sm border border-[#e5e5e0] dark:border-[#332f25]" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCQ25_Ry-5BVGmbyIqOp0uE2DKiPEkNbWV-4v_yy68a1Cjrsvz-K9XrQUUS1cTHmN3b45P_XtarGoekbjlVikbh4QKm5b08sMmx34am39NCb0kubirwWHV_6uzaKejTXY1XJAOwvYHP7gG2NblWdbDqLYdXdXNPcRcVDENoxwxCzOGjEC4HZBiAMEWyJNIt4xXh3ewQs6-YEUxBfONH7Vt8gyduZYG-N21FB60rsL2dueBVNA50NVg1IE5OrroOgGXAAU1iAt1PUDs')" }}></div>
                        </div>
                        <div className="flex flex-col flex-1 justify-between py-0.5">
                            <div>
                                <div className="flex justify-between items-start">
                                    <h3 className="text-[#181611] dark:text-[#f8f8f5] text-lg font-bold leading-tight group-hover:text-shop-primary transition-colors">Ethiopian Yirgacheffe - Vintage Harvest</h3>
                                    <p className="text-[#181611] dark:text-[#f8f8f5] font-semibold text-lg ml-2">$24.00</p>
                                </div>
                                <p className="text-[#8a8060] dark:text-[#a19980] text-sm mt-1">Whole Bean, 250g</p>
                            </div>
                            <div className="flex items-center justify-between mt-3">
                                <div className="flex items-center border border-[#dcdad5] dark:border-[#4a4538] rounded-md bg-white dark:bg-[#2a261a]">
                                    <button className="px-2.5 py-1 hover:text-shop-primary transition-colors disabled:opacity-50">
                                        <span className="material-symbols-outlined text-lg align-middle">remove</span>
                                    </button>
                                    <span className="w-8 text-center text-sm font-medium text-[#181611] dark:text-white">1</span>
                                    <button className="px-2.5 py-1 hover:text-shop-primary transition-colors">
                                        <span className="material-symbols-outlined text-lg align-middle">add</span>
                                    </button>
                                </div>
                                <button className="text-xs font-medium text-[#8a8060] hover:text-red-500 dark:hover:text-red-400 underline decoration-dotted underline-offset-4 transition-colors">Remove</button>
                            </div>
                        </div>
                    </div>
                    <div className="h-px w-full bg-[#f0eee6] dark:bg-[#2a261a]"></div>

                    {/* Item 2 */}
                    <div className="flex gap-4 group cart-item">
                        <div className="shrink-0 relative">
                            <div className="w-24 h-24 rounded-lg bg-cover bg-center shadow-sm border border-[#e5e5e0] dark:border-[#332f25]" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAKKDixduGrGpXPm4PAjjKItS7J6Ig-rUjfSVXJeeY6KonKQ9Am-lOEsWI2rVL8v1RPkpSjod_xEDeg1BZRVJEa0vFHhp7l7xcm2yb2h8Yz3DOAv2-vMZ8MjDUzknsz0ixpgUFmu8b4w2aEtvM5aERa7EXb3naTirIaPK_YKGqDVjpFztNDL-MK-2d4SZWetzbxdcZBl7FAE-qmKoQbGv5bjaZGr5jtlLbCHxKpPk1ETu8_2oVKPhLb86QOlxAjaqYFLARf7GvNmc4')" }}></div>
                        </div>
                        <div className="flex flex-col flex-1 justify-between py-0.5">
                            <div>
                                <div className="flex justify-between items-start">
                                    <h3 className="text-[#181611] dark:text-[#f8f8f5] text-lg font-bold leading-tight group-hover:text-shop-primary transition-colors">Italian Espresso Roast</h3>
                                    <p className="text-[#181611] dark:text-[#f8f8f5] font-semibold text-lg ml-2">$37.00</p>
                                </div>
                                <p className="text-[#8a8060] dark:text-[#a19980] text-sm mt-1">Ground for Espresso, 500g</p>
                            </div>
                            <div className="flex items-center justify-between mt-3">
                                <div className="flex items-center border border-[#dcdad5] dark:border-[#4a4538] rounded-md bg-white dark:bg-[#2a261a]">
                                    <button className="px-2.5 py-1 hover:text-shop-primary transition-colors">
                                        <span className="material-symbols-outlined text-lg align-middle">remove</span>
                                    </button>
                                    <span className="w-8 text-center text-sm font-medium text-[#181611] dark:text-white">2</span>
                                    <button className="px-2.5 py-1 hover:text-shop-primary transition-colors">
                                        <span className="material-symbols-outlined text-lg align-middle">add</span>
                                    </button>
                                </div>
                                <button className="text-xs font-medium text-[#8a8060] hover:text-red-500 dark:hover:text-red-400 underline decoration-dotted underline-offset-4 transition-colors">Remove</button>
                            </div>
                        </div>
                    </div>
                    <div className="h-px w-full bg-[#f0eee6] dark:bg-[#2a261a]"></div>

                    {/* Item 3 */}
                    <div className="flex gap-4 group cart-item">
                        <div className="shrink-0 relative">
                            <div className="w-24 h-24 rounded-lg bg-cover bg-center shadow-sm border border-[#e5e5e0] dark:border-[#332f25]" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDF8d8haeqnCkHoqzkosUoguza24HpZsb53JnRRLcQjVYGNZkMAFGh5DXVNTNx5G9a1WqeeQd9wgyv5Ktl2HycDeLCqR8LWz0j6eYKykEssXsDHlTBnTBbeq-fhzPkvIm-4HnWj_uJ7OIW2C-c_DTnpWrGpq60f8m6aOGui4JKcdwVOMnXc646fshv2efT689m0qSC63wetzBdQyHLG3XBKF4X80LOXTAjcUnrZ1TaMV6OoqjuCHVzjNayNUghCo9dhE9UlBFCChqQ')" }}></div>
                        </div>
                        <div className="flex flex-col flex-1 justify-between py-0.5">
                            <div>
                                <div className="flex justify-between items-start">
                                    <h3 className="text-[#181611] dark:text-[#f8f8f5] text-lg font-bold leading-tight group-hover:text-shop-primary transition-colors">Ceramic Pour-over Set</h3>
                                    <p className="text-[#181611] dark:text-[#f8f8f5] font-semibold text-lg ml-2">$42.00</p>
                                </div>
                                <p className="text-[#8a8060] dark:text-[#a19980] text-sm mt-1">Matte White, V60 Style</p>
                            </div>
                            <div className="flex items-center justify-between mt-3">
                                <div className="flex items-center border border-[#dcdad5] dark:border-[#4a4538] rounded-md bg-white dark:bg-[#2a261a]">
                                    <button className="px-2.5 py-1 hover:text-shop-primary transition-colors disabled:opacity-50">
                                        <span className="material-symbols-outlined text-lg align-middle">remove</span>
                                    </button>
                                    <span className="w-8 text-center text-sm font-medium text-[#181611] dark:text-white">1</span>
                                    <button className="px-2.5 py-1 hover:text-shop-primary transition-colors">
                                        <span className="material-symbols-outlined text-lg align-middle">add</span>
                                    </button>
                                </div>
                                <button className="text-xs font-medium text-[#8a8060] hover:text-red-500 dark:hover:text-red-400 underline decoration-dotted underline-offset-4 transition-colors">Remove</button>
                            </div>
                        </div>
                    </div>

                    {/* Recommendations Section */}
                    <div className="pt-6">
                        <h4 className="text-sm font-bold uppercase tracking-wider text-[#8a8060] mb-4 border-b border-[#f0eee6] dark:border-[#2a261a] pb-2">You might also like</h4>
                        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
                            <div className="min-w-[140px] p-3 rounded-lg bg-white dark:bg-[#2a261a] border border-[#f0eee6] dark:border-[#332f25] hover:border-shop-primary/50 transition-colors cursor-pointer">
                                <div className="w-full aspect-square bg-cover bg-center rounded mb-2" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBRnQZqcZEQIb5s12yjuS3VRfju0AysqkbUfKQLdLSgzqhYxL6ntcelswJyneEOYrhIZIfdEZHy3PxNXD8zwRV7_l5m5MFRuahR0Ip3o_J3XnxParrikNbbFDNvdV0AzOfu3x409tw3gfIDrmG18hkqVz__rSnYWot4Z9Jwj7_ejkcvf2CN0CxCDYo_jACELk85bq6o-3xulXy2FSyyFguilRmraPhDDIBwOu_l6Fj8xVqRJbVsuKWK-McSElu3emnaKoFuzMVT8-Y')" }}></div>
                                <p className="text-sm font-bold text-[#181611] dark:text-white truncate">French Roast</p>
                                <p className="text-xs text-[#8a8060]">$19.00</p>
                                <button className="mt-2 w-full text-xs font-bold text-shop-primary uppercase tracking-wide border border-shop-primary/30 rounded py-1 hover:bg-shop-primary hover:text-[#181611] transition-colors">Add</button>
                            </div>
                            <div className="min-w-[140px] p-3 rounded-lg bg-white dark:bg-[#2a261a] border border-[#f0eee6] dark:border-[#332f25] hover:border-shop-primary/50 transition-colors cursor-pointer">
                                <div className="w-full aspect-square bg-cover bg-center rounded mb-2" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDwbn1SpygUZAhl0xZP3LTr6cz6TxQRBJV1yBPoWdP_ugYyUdCM9fKZ8ql9o0D1cc2KsFS4Ms2FE6wYBma6OBy6PsCJqXTWyghqKcMePWCmaXYs4ihPolzACVV9kYwqVVYJeJkv_azg95pVgi3P8WAZCeAghY7jaYo0KSvsi37VN34Xjqwon_u9CQvU-u8g7C2FDDzzmx0EZrP08PwDvOFUO32P4zf9xxm-2OKBWjrl_RGaVrsu-yqqSkWkgv6TV9KZ8iwzjLEnabI')" }}></div>
                                <p className="text-sm font-bold text-[#181611] dark:text-white truncate">Cold Brew Kit</p>
                                <p className="text-xs text-[#8a8060]">$28.00</p>
                                <button className="mt-2 w-full text-xs font-bold text-shop-primary uppercase tracking-wide border border-shop-primary/30 rounded py-1 hover:bg-shop-primary hover:text-[#181611] transition-colors">Add</button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer / Checkout Actions */}
                <div className="relative z-10 px-6 py-6 border-t border-[#e5e5e0] dark:border-[#332f25] bg-background-light dark:bg-background-dark shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] cart-summary">
                    <div className="space-y-3 mb-6">
                        <div className="flex justify-between items-center text-[#8a8060] dark:text-[#a19980] text-sm">
                            <span>Subtotal</span>
                            <span className="font-medium">$103.00</span>
                        </div>
                        <div className="flex justify-between items-center text-[#8a8060] dark:text-[#a19980] text-sm">
                            <span>Shipping</span>
                            <span>Calculated at checkout</span>
                        </div>
                        <div className="flex justify-between items-end pt-2 border-t border-dashed border-[#dcdad5] dark:border-[#4a4538]">
                            <span className="text-base font-bold text-[#181611] dark:text-white">Total</span>
                            <span className="text-2xl font-bold text-[#181611] dark:text-white font-display italic">$103.00</span>
                        </div>
                    </div>
                    <MagneticButton>
                        <Link to="/checkout" className="w-full flex items-center justify-center gap-2 bg-coffee-brown hover:bg-primary text-white hover:text-[#181611] dark:bg-white dark:text-[#181611] dark:hover:bg-shop-primary font-bold py-4 rounded-lg transition-all duration-300 shadow-md group">
                            <span className="uppercase tracking-widest text-sm">Proceed to Checkout</span>
                            <span className="material-symbols-outlined text-lg group-hover:translate-x-1 transition-transform">arrow_forward</span>
                        </Link>
                    </MagneticButton>
                    <p className="text-center mt-4 text-xs text-[#8a8060] flex items-center justify-center gap-1">
                        <span className="material-symbols-outlined text-sm">lock</span>
                        Secure checkout powered by Stripe
                    </p>
                </div>
            </aside>
        </div>
    )
}
