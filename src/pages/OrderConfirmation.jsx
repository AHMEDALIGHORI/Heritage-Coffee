
import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import MagneticButton from '../components/MagneticButton';

export default function OrderConfirmation() {
    const mainRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.confirmation-hero', {
                y: 30,
                opacity: 0,
                duration: 1,
                ease: 'power3.out',
                delay: 0.2
            });

            gsap.from('.confirmation-card', {
                y: 50,
                opacity: 0,
                duration: 0.8,
                ease: 'power2.out',
                delay: 0.5
            });

        }, mainRef);
        return () => ctx.revert();
    }, []);

    return (
        <div ref={mainRef} className="bg-background-light dark:bg-background-dark text-gray-900 dark:text-gray-100 font-display antialiased min-h-screen flex flex-col">
            {/* Top Navigation */}
            <nav className="w-full border-b border-paper-border bg-background-dark/95 backdrop-blur-md sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-3 text-shop-primary">
                        <span className="material-symbols-outlined text-3xl">coffee_maker</span>
                        <h1 className="text-white text-2xl font-bold tracking-tight italic">Vintage Brews</h1>
                    </div>
                    <div className="hidden md:flex items-center gap-8">
                        <Link className="text-gray-300 hover:text-shop-primary transition-colors text-sm font-medium uppercase tracking-wider" to="/shop">Shop</Link>
                        <Link className="text-gray-300 hover:text-shop-primary transition-colors text-sm font-medium uppercase tracking-wider" to="#">Subscriptions</Link>
                        <Link className="text-gray-300 hover:text-shop-primary transition-colors text-sm font-medium uppercase tracking-wider" to="/brewing-guide">Brew Guides</Link>
                        <Link className="text-gray-300 hover:text-shop-primary transition-colors text-sm font-medium uppercase tracking-wider" to="/story">Our Story</Link>
                    </div>
                    <div className="flex items-center gap-3">
                        <button className="flex items-center justify-center p-2 rounded-lg text-gray-300 hover:text-white hover:bg-white/5 transition-colors">
                            <span className="material-symbols-outlined">search</span>
                        </button>
                        <button className="flex items-center justify-center p-2 rounded-lg text-gray-300 hover:text-white hover:bg-white/5 transition-colors relative">
                            <span className="material-symbols-outlined">shopping_bag</span>
                            <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-shop-primary"></span>
                        </button>
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <main className="flex-grow flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
                {/* Decorative Background Elements */}
                <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none z-0" style={{ backgroundImage: "radial-gradient(#f2b90d 1px, transparent 1px)", backgroundSize: "32px 32px" }}></div>
                <div className="relative z-10 w-full max-w-4xl flex flex-col items-center gap-10">
                    {/* Hero Message */}
                    <div className="text-center space-y-4 confirmation-hero">
                        <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-shop-primary/10 text-shop-primary mb-4 border border-shop-primary/20">
                            <span className="material-symbols-outlined text-4xl">check_circle</span>
                        </div>
                        <h2 className="text-5xl md:text-6xl font-display font-medium text-white tracking-tight italic">
                            Thank you for your order
                        </h2>
                        <p className="text-xl text-gray-400 font-light max-w-2xl mx-auto">
                            Your exceptional brew is being carefully prepared by our master roasters.
                        </p>
                    </div>

                    {/* Order Confirmation Card */}
                    <div className="w-full bg-confirmation-paper-dark border border-paper-border rounded-xl shadow-2xl overflow-hidden relative confirmation-card">
                        {/* Top Gold Accent Line */}
                        <div className="h-1 w-full bg-gradient-to-r from-transparent via-shop-primary to-transparent opacity-80"></div>
                        <div className="p-8 md:p-10 grid grid-cols-1 lg:grid-cols-3 gap-10">
                            {/* Left Column: Order Details & Items */}
                            <div className="lg:col-span-2 space-y-8">
                                <div className="flex items-start justify-between border-b border-paper-border pb-6">
                                    <div>
                                        <p className="text-sm text-shop-primary uppercase tracking-wider font-semibold mb-1">Order Number</p>
                                        <p className="text-2xl text-white font-serif">#9204</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-sm text-gray-400 mb-1">Date</p>
                                        <p className="text-white">October 21, 2023</p>
                                    </div>
                                </div>
                                {/* Items List */}
                                <div className="space-y-6">
                                    {/* Item 1 */}
                                    <div className="flex gap-4">
                                        <div className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-lg bg-black border border-paper-border">
                                            <img alt="Bag of whole coffee beans" className="h-full w-full object-cover opacity-90" data-alt="Bag of whole coffee beans" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB5AfSpcOxX3-hoMVResxoN-mbAGYfPW38M8ewpTZmlG9rHkI4S-GLYUHVhiU3PvSqNTdZc8oEOytpylo4l0h-0IwjZ6e1LNfIIH4xoBrBeOFyLJIBKFvPnikkV8kO9rO4Wd-ljbiKMNo4b5NVxHyA9vB-bTW1IJd_w8N7n5uiaNWNDFhdgMZdpWZ75p68S8HSmr2Hw-1o6iurZAMmprLx1kGwWgYzCwm2MF3T2idCCIzoByY2GoHr5Yjhu1TxvMFsxARZ3hWAMeEQ" />
                                        </div>
                                        <div className="flex flex-1 flex-col justify-center">
                                            <div className="flex justify-between">
                                                <h3 className="text-lg font-medium text-white">Ethiopian Yirgacheffe (Whole Bean)</h3>
                                                <p className="text-white font-medium">$42.00</p>
                                            </div>
                                            <p className="text-gray-400 text-sm mt-1">Light Roast • Floral & Citrus Notes</p>
                                            <p className="text-gray-500 text-sm mt-1">Qty: 2</p>
                                        </div>
                                    </div>
                                    {/* Item 2 */}
                                    <div className="flex gap-4">
                                        <div className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-lg bg-black border border-paper-border">
                                            <img alt="Ceramic coffee dripper pouring coffee" className="h-full w-full object-cover opacity-90" data-alt="Ceramic coffee dripper pouring coffee" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDaKn71Ye_WTn2ulEuYv7sN4roSwo_4KdWSM80G_OJUe4JEfuMBmTmL3x126FD-xSU6RSzncrqNmiUZlt_nprg3WNsieEJyrAYKiPX7kxz-Bx3E2-34dLM0ACKL04jbmvbRNGXH1HoE3MHuF8NaqC0alsYpncP999K-Hia26sjg9IsUUVKfz0oH-PN7_-fMqHKCtaKbXhVhZbR43_0t1XThHeFoeigIUp1LRJu49TZhEMjxHFxBwsXHlIKZ02dcKHb2iY6SJh2DiuY" />
                                        </div>
                                        <div className="flex flex-1 flex-col justify-center">
                                            <div className="flex justify-between">
                                                <h3 className="text-lg font-medium text-white">V60 Ceramic Dripper</h3>
                                                <p className="text-white font-medium">$22.50</p>
                                            </div>
                                            <p className="text-gray-400 text-sm mt-1">Matte Black • Size 02</p>
                                            <p className="text-gray-500 text-sm mt-1">Qty: 1</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Right Column: Shipping & Summary */}
                            <div className="lg:col-span-1 flex flex-col gap-8 lg:border-l lg:border-paper-border lg:pl-10">
                                {/* Shipping Info */}
                                <div>
                                    <h4 className="text-sm text-shop-primary uppercase tracking-wider font-semibold mb-4 flex items-center gap-2">
                                        <span className="material-symbols-outlined text-lg">local_shipping</span>
                                        Shipping Details
                                    </h4>
                                    <div className="space-y-4">
                                        <div>
                                            <p className="text-gray-400 text-sm mb-1">Delivery Address</p>
                                            <p className="text-white text-sm leading-relaxed">
                                                Alex Morgan<br />
                                                1242 Coffee Lane, Suite 4B<br />
                                                Seattle, WA 98101
                                            </p>
                                        </div>
                                        <div>
                                            <p className="text-gray-400 text-sm mb-1">Estimated Arrival</p>
                                            <p className="text-white text-sm font-medium">Oct 24 - Oct 26</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Cost Summary */}
                                <div className="bg-black/20 p-6 rounded-lg border border-white/5 mt-auto">
                                    <div className="space-y-3 border-b border-white/10 pb-4 mb-4">
                                        <div className="flex justify-between text-sm">
                                            <span className="text-gray-400">Subtotal</span>
                                            <span className="text-gray-200">$64.50</span>
                                        </div>
                                        <div className="flex justify-between text-sm">
                                            <span className="text-gray-400">Shipping</span>
                                            <span className="text-gray-200">$5.00</span>
                                        </div>
                                        <div className="flex justify-between text-sm">
                                            <span className="text-gray-400">Tax</span>
                                            <span className="text-gray-200">$4.20</span>
                                        </div>
                                    </div>
                                    <div className="flex justify-between items-baseline">
                                        <span className="text-white font-medium">Total</span>
                                        <span className="text-2xl text-shop-primary font-bold font-serif">$73.70</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/* Card Footer Graphic */}
                        <div className="h-24 w-full bg-cover bg-center opacity-20 mix-blend-overlay pointer-events-none absolute bottom-0 left-0" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBXCGOlXwlDgueS8FPVsZfc52-7DW4NEpn5Gc9bQiwKzs4KE0lWkVrMuAsQqfESCHSI1YPfbZJkI8iZFCFsev3s-r5u0MHfKrbAiZ4o-XqxIp27In0XiVTubhzILsiTmb0tGDEFRLWqJpZ9-KCXrRkQzFGP2HJimP_D4g10yEAt2LdxP_aOcZOx0DZPZyCFbfwK4z_mTsl0N1GctXUCZINklsLa-H3A-WcNoBXVKIRYuICzZQDRlb86s-03LQeRYZ6ouWwu-9sba5Y')" }}>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto pt-4">
                        <MagneticButton>
                            <Link to="/brewing-guide" className="w-full sm:w-auto px-8 py-3.5 bg-shop-primary hover:bg-yellow-500 text-background-dark font-bold text-sm tracking-wide uppercase rounded transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-shop-primary/20">
                                <span className="material-symbols-outlined">menu_book</span>
                                Explore Brewing Guide
                            </Link>
                        </MagneticButton>
                        <MagneticButton>
                            <Link to="/" className="w-full sm:w-auto px-8 py-3.5 bg-transparent border border-gray-600 hover:border-shop-primary hover:text-shop-primary text-gray-300 font-medium text-sm tracking-wide uppercase rounded transition-all duration-300 flex items-center justify-center gap-2">
                                Return to Home
                            </Link>
                        </MagneticButton>
                    </div>
                    <p className="text-sm text-gray-500 mt-4">Need help? <Link className="text-shop-primary hover:underline" to="/contact">Contact Support</Link></p>
                </div>
            </main>

            {/* Simple Footer */}
            <footer className="bg-background-dark border-t border-paper-border py-8">
                <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-500 text-sm font-sans">© 2023 Vintage Brews. All rights reserved.</p>
                    <div className="flex gap-6">
                        <Link className="text-gray-500 hover:text-shop-primary transition-colors text-xl" to="#">
                            <svg aria-hidden="true" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"></path></svg>
                        </Link>
                        <Link className="text-gray-500 hover:text-shop-primary transition-colors text-xl" to="#">
                            <svg aria-hidden="true" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"></path></svg>
                        </Link>
                        <Link className="text-gray-500 hover:text-shop-primary transition-colors text-xl" to="#">
                            <svg aria-hidden="true" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2c5.514 0 10 4.486 10 10s-4.486 10-10 10-10-4.486-10-10 4.486-10 10-10zm0-2C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 6c-3.314 0-6 2.686-6 6s2.686 6 6 6 6-2.686 6-6-2.686-6-6-6zm0 10c-2.209 0-4-1.791-4-4s1.791-4 4-4 4 1.791 4 4-1.791 4-4 4z"></path></svg>
                        </Link>
                    </div>
                </div>
            </footer>
        </div>
    )
}
