
import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import MagneticButton from '../components/MagneticButton';

export default function Checkout() {
    const mainRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.checkout-col-left', {
                x: -30,
                opacity: 0,
                duration: 0.8,
                ease: 'power2.out',
                delay: 0.2
            });

            gsap.from('.checkout-col-right', {
                x: 30,
                opacity: 0,
                duration: 0.8,
                ease: 'power2.out',
                delay: 0.4
            });

        }, mainRef);
        return () => ctx.revert();
    }, []);

    return (
        <div ref={mainRef} className="bg-background-light dark:bg-background-dark min-h-screen flex flex-col font-display text-text-dark dark:text-white">
            {/* Top Navigation */}
            <header className="sticky top-0 z-50 w-full border-b border-border-color bg-white/95 backdrop-blur-sm dark:bg-background-dark/95 dark:border-white/10 px-6 py-4 transition-all duration-300">
                <div className="mx-auto flex max-w-7xl items-center justify-between">
                    <div className="flex items-center gap-3">
                        <span className="material-symbols-outlined text-3xl text-shop-primary">local_cafe</span>
                        <h2 className="text-xl font-bold tracking-tight text-text-dark dark:text-white">The Vintage Bean</h2>
                    </div>
                    <div className="hidden md:flex items-center gap-8">
                        <div className="flex items-center gap-2 text-sm font-medium">
                            <span className="material-symbols-outlined text-shop-primary text-lg">lock</span>
                            <span className="uppercase tracking-widest text-xs">Secure Checkout</span>
                        </div>
                    </div>
                    <button className="relative group flex items-center justify-center rounded-lg bg-transparent p-2 hover:bg-background-light dark:hover:bg-white/5 transition-colors">
                        <span className="material-symbols-outlined text-text-dark dark:text-white">shopping_bag</span>
                        <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-shop-primary text-[10px] font-bold text-text-dark">2</span>
                    </button>
                </div>
            </header>

            {/* Main Content */}
            <main className="flex-grow w-full">
                <div className="mx-auto flex max-w-7xl flex-col lg:flex-row">
                    {/* LEFT COLUMN: Forms */}
                    <div className="w-full lg:w-[60%] px-6 py-10 lg:px-10 lg:py-12 border-r border-border-color dark:border-white/10 bg-white dark:bg-background-dark min-h-[calc(100vh-80px)] checkout-col-left">
                        {/* Breadcrumbs */}
                        <nav className="mb-10 flex items-center gap-3 text-sm font-medium">
                            <Link className="text-shop-primary hover:text-shop-primary/80 transition-colors" to="/cart">Cart</Link>
                            <span className="material-symbols-outlined text-base text-text-muted">chevron_right</span>
                            <span className="text-text-dark dark:text-white">Shipping</span>
                            <span className="material-symbols-outlined text-base text-text-muted">chevron_right</span>
                            <span className="text-text-muted">Payment</span>
                        </nav>
                        <div className="max-w-xl">
                            <h1 className="mb-2 text-4xl font-bold text-text-dark dark:text-white">Shipping Details</h1>
                            <p className="mb-8 text-text-muted text-lg">Where should we send your fresh beans?</p>

                            {/* Contact Info Section */}
                            <div className="mb-10">
                                <div className="flex items-center justify-between mb-4">
                                    <h3 className="text-xl font-semibold text-text-dark dark:text-white">Contact Information</h3>
                                    <Link className="text-sm text-shop-primary underline decoration-shop-primary/30 underline-offset-4 hover:decoration-shop-primary" to="#">Log in</Link>
                                </div>
                                <div className="space-y-4">
                                    <label className="block">
                                        <span className="text-sm font-medium text-text-dark dark:text-white mb-1 block">Email Address</span>
                                        <input className="w-full rounded-lg border-border-color bg-background-light px-4 py-3 text-base text-text-dark placeholder-text-muted focus:border-shop-primary focus:ring-1 focus:ring-shop-primary dark:bg-white/5 dark:border-white/10 dark:text-white transition-all duration-200" placeholder="barista@example.com" type="email" />
                                    </label>
                                    <label className="flex items-center gap-2 cursor-pointer group">
                                        <input defaultChecked className="h-4 w-4 rounded border-border-color text-shop-primary focus:ring-shop-primary dark:bg-white/5 dark:border-white/20" type="checkbox" />
                                        <span className="text-sm text-text-muted group-hover:text-text-dark dark:group-hover:text-white transition-colors">Email me with news and offers</span>
                                    </label>
                                </div>
                            </div>

                            {/* Shipping Address Section */}
                            <div className="mb-10">
                                <h3 className="mb-4 text-xl font-semibold text-text-dark dark:text-white">Shipping Address</h3>
                                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                    <label className="block">
                                        <span className="text-sm font-medium text-text-dark dark:text-white mb-1 block">First Name</span>
                                        <input className="w-full rounded-lg border-border-color bg-background-light px-4 py-3 text-base text-text-dark focus:border-shop-primary focus:ring-1 focus:ring-shop-primary dark:bg-white/5 dark:border-white/10 dark:text-white transition-all duration-200" type="text" />
                                    </label>
                                    <label className="block">
                                        <span className="text-sm font-medium text-text-dark dark:text-white mb-1 block">Last Name</span>
                                        <input className="w-full rounded-lg border-border-color bg-background-light px-4 py-3 text-base text-text-dark focus:border-shop-primary focus:ring-1 focus:ring-shop-primary dark:bg-white/5 dark:border-white/10 dark:text-white transition-all duration-200" type="text" />
                                    </label>
                                    <label className="block md:col-span-2">
                                        <span className="text-sm font-medium text-text-dark dark:text-white mb-1 block">Address</span>
                                        <div className="relative">
                                            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-text-muted">home</span>
                                            <input className="w-full rounded-lg border-border-color bg-background-light pl-10 pr-4 py-3 text-base text-text-dark focus:border-shop-primary focus:ring-1 focus:ring-shop-primary dark:bg-white/5 dark:border-white/10 dark:text-white transition-all duration-200" placeholder="123 Coffee Lane" type="text" />
                                        </div>
                                    </label>
                                    <label className="block md:col-span-2">
                                        <span className="text-sm font-medium text-text-dark dark:text-white mb-1 block">Apartment, suite, etc. (optional)</span>
                                        <input className="w-full rounded-lg border-border-color bg-background-light px-4 py-3 text-base text-text-dark focus:border-shop-primary focus:ring-1 focus:ring-shop-primary dark:bg-white/5 dark:border-white/10 dark:text-white transition-all duration-200" type="text" />
                                    </label>
                                    <label className="block">
                                        <span className="text-sm font-medium text-text-dark dark:text-white mb-1 block">City</span>
                                        <input className="w-full rounded-lg border-border-color bg-background-light px-4 py-3 text-base text-text-dark focus:border-shop-primary focus:ring-1 focus:ring-shop-primary dark:bg-white/5 dark:border-white/10 dark:text-white transition-all duration-200" type="text" />
                                    </label>
                                    <div className="grid grid-cols-2 gap-4">
                                        <label className="block">
                                            <span className="text-sm font-medium text-text-dark dark:text-white mb-1 block">State</span>
                                            <select className="w-full rounded-lg border-border-color bg-background-light px-4 py-3 text-base text-text-dark focus:border-shop-primary focus:ring-1 focus:ring-shop-primary dark:bg-white/5 dark:border-white/10 dark:text-white transition-all duration-200 appearance-none">
                                                <option>CA</option>
                                                <option>NY</option>
                                                <option>TX</option>
                                            </select>
                                        </label>
                                        <label className="block">
                                            <span className="text-sm font-medium text-text-dark dark:text-white mb-1 block">ZIP Code</span>
                                            <input className="w-full rounded-lg border-border-color bg-background-light px-4 py-3 text-base text-text-dark focus:border-shop-primary focus:ring-1 focus:ring-shop-primary dark:bg-white/5 dark:border-white/10 dark:text-white transition-all duration-200" type="text" />
                                        </label>
                                    </div>
                                </div>
                            </div>

                            {/* Shipping Method */}
                            <div className="mb-10">
                                <h3 className="mb-4 text-xl font-semibold text-text-dark dark:text-white">Shipping Method</h3>
                                <div className="rounded-lg border border-border-color dark:border-white/10 overflow-hidden">
                                    <label className="flex items-center justify-between p-4 cursor-pointer hover:bg-background-light dark:hover:bg-white/5 transition-colors border-b border-border-color dark:border-white/10">
                                        <div className="flex items-center gap-3">
                                            <input defaultChecked className="h-4 w-4 border-border-color text-shop-primary focus:ring-shop-primary dark:bg-white/5 dark:border-white/20" name="shipping" type="radio" />
                                            <div className="flex flex-col">
                                                <span className="text-sm font-bold text-text-dark dark:text-white">Standard Shipping</span>
                                                <span className="text-xs text-text-muted">3-5 Business Days</span>
                                            </div>
                                        </div>
                                        <span className="font-bold text-text-dark dark:text-white">Free</span>
                                    </label>
                                    <label className="flex items-center justify-between p-4 cursor-pointer hover:bg-background-light dark:hover:bg-white/5 transition-colors">
                                        <div className="flex items-center gap-3">
                                            <input className="h-4 w-4 border-border-color text-shop-primary focus:ring-shop-primary dark:bg-white/5 dark:border-white/20" name="shipping" type="radio" />
                                            <div className="flex flex-col">
                                                <span className="text-sm font-bold text-text-dark dark:text-white">Express Delivery</span>
                                                <span className="text-xs text-text-muted">1-2 Business Days</span>
                                            </div>
                                        </div>
                                        <span className="font-bold text-text-dark dark:text-white">$12.00</span>
                                    </label>
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="mt-8 flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between">
                                <Link className="flex items-center justify-center gap-2 text-sm font-medium text-shop-primary hover:text-shop-primary/80 transition-colors py-3" to="/cart">
                                    <span className="material-symbols-outlined text-lg">arrow_back</span>
                                    Return to Cart
                                </Link>
                                <MagneticButton>
                                    <Link to="/order-confirmation" className="flex items-center justify-center gap-2 rounded-lg bg-shop-primary px-8 py-4 text-base font-bold text-text-dark hover:bg-shop-primary/90 hover:shadow-lg hover:shadow-shop-primary/20 transition-all duration-300 transform active:scale-[0.98]">
                                        Continue to Payment
                                    </Link>
                                </MagneticButton>
                            </div>

                            <div className="mt-10 border-t border-border-color dark:border-white/10 pt-6">
                                <div className="flex gap-4 text-text-muted text-xs justify-center sm:justify-start">
                                    <Link className="hover:underline" to="#">Refund Policy</Link>
                                    <Link className="hover:underline" to="#">Shipping Policy</Link>
                                    <Link className="hover:underline" to="#">Privacy Policy</Link>
                                    <Link className="hover:underline" to="#">Terms of Service</Link>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* RIGHT COLUMN: Order Summary */}
                    <div className="w-full lg:w-[40%] bg-background-light dark:bg-[#1c180d] px-6 py-10 lg:px-10 lg:py-12 relative checkout-col-right">
                        <div className="sticky top-24 max-w-md mx-auto lg:max-w-none">
                            <h2 className="mb-6 text-xl font-bold text-text-dark dark:text-white lg:hidden">Order Summary</h2>
                            {/* Items List */}
                            <div className="space-y-6 mb-8 max-h-[40vh] overflow-y-auto pr-2 custom-scrollbar">
                                {/* Item 1 */}
                                <div className="flex items-start gap-4">
                                    <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-lg border border-border-color dark:border-white/10 bg-white dark:bg-white/5">
                                        <img alt="Brown paper coffee bag labeled Ethiopian Yirgacheffe" className="h-full w-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCJEiXkJujDX8mkMmVd2hM0mb2kfY8jjRyPpTXMcIkgWnLxCj48ygZ3WyAq_QXs-NNVy6ArPQlEKNtZYnt4b4ZzrefLAMwIGDG_MiZ7NGrITkJny1o3MVD1fjUdgMgg4xsV2AWQMX6Es-5B5fxsg3roLRA-c4cmNVEdWhJFmDi5vTxnlRtztT0zBlFREY30f_sFSlx0OLW3WBitAt2MEt0Os8vejcWHzBrIE2uy20b3lbKCJc8W2T8B1mVF7MU-iOtciHD27bLwilU" />
                                        <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-text-dark text-xs font-bold text-white dark:bg-shop-primary dark:text-text-dark shadow-md">1</span>
                                    </div>
                                    <div className="flex flex-1 flex-col">
                                        <h4 className="font-bold text-text-dark dark:text-white">Ethiopian Yirgacheffe</h4>
                                        <p className="text-sm text-text-muted">Whole Bean, 12oz</p>
                                    </div>
                                    <span className="font-bold text-text-dark dark:text-white">$24.00</span>
                                </div>
                                {/* Item 2 */}
                                <div className="flex items-start gap-4">
                                    <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-lg border border-border-color dark:border-white/10 bg-white dark:bg-white/5">
                                        <img alt="Dark roasted coffee beans in a wooden scoop" className="h-full w-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCEcv2QayybWKFBLYhik8xvjXQCIGdRi3g6zlzYfo9FRxvSxLhfblNDRmCSmB_JOzZsJUEYVBsEqB2np4x24MZZ6BCL7T61miAZSre75IJHrchgqb2TyGMJVzCv_8KjMjdAertF2up8BDUgwIlcRXZtimHxjP5uD6Zbl5tvAYfQENzuhILIokN4TAKbU2ttgJ3QtqZQiXxc1y1hW3u8NI0vFHbjyDzdQTGyJOhxN1mzGlGYDUFPmG9ZmutwZfd6Q9y-bdYjQyVe8eE" />
                                        <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-text-dark text-xs font-bold text-white dark:bg-shop-primary dark:text-text-dark shadow-md">1</span>
                                    </div>
                                    <div className="flex flex-1 flex-col">
                                        <h4 className="font-bold text-text-dark dark:text-white">Colombia Huila</h4>
                                        <p className="text-sm text-text-muted">Medium Roast, 12oz</p>
                                    </div>
                                    <span className="font-bold text-text-dark dark:text-white">$22.00</span>
                                </div>
                            </div>

                            {/* Discount Code */}
                            <div className="mb-8 border-t border-b border-border-color dark:border-white/10 py-6">
                                <div className="flex gap-3">
                                    <input className="w-full rounded-lg border-border-color bg-white dark:bg-white/5 px-4 py-3 text-sm text-text-dark dark:text-white focus:border-shop-primary focus:ring-1 focus:ring-shop-primary placeholder:text-text-muted" placeholder="Gift card or discount code" type="text" />
                                    <button className="rounded-lg border border-border-color dark:border-white/20 bg-white dark:bg-white/5 px-4 py-3 text-sm font-bold text-text-muted hover:bg-gray-50 dark:hover:bg-white/10 hover:text-text-dark dark:hover:text-white transition-colors">Apply</button>
                                </div>
                            </div>

                            {/* Cost Breakdown */}
                            <div className="space-y-3 mb-6">
                                <div className="flex justify-between text-sm text-text-muted">
                                    <span>Subtotal</span>
                                    <span className="font-medium text-text-dark dark:text-white">$46.00</span>
                                </div>
                                <div className="flex justify-between text-sm text-text-muted">
                                    <span>Shipping</span>
                                    <span className="text-xs uppercase tracking-wider text-text-muted">(Calculated at next step)</span>
                                </div>
                                <div className="flex justify-between text-sm text-text-muted">
                                    <div className="flex items-center gap-1">
                                        <span>Estimated Taxes</span>
                                        <span className="material-symbols-outlined text-xs cursor-help" title="Based on 8.5% rate">help</span>
                                    </div>
                                    <span className="font-medium text-text-dark dark:text-white">$3.91</span>
                                </div>
                            </div>

                            {/* Total */}
                            <div className="flex items-baseline justify-between border-t border-border-color dark:border-white/10 pt-6">
                                <span className="text-lg font-medium text-text-dark dark:text-white">Total</span>
                                <div className="flex items-baseline gap-2">
                                    <span className="text-sm text-text-muted">USD</span>
                                    <span className="text-3xl font-bold text-text-dark dark:text-white">$49.91</span>
                                </div>
                            </div>

                            {/* Trust Badges */}
                            <div className="mt-8 flex items-center justify-center gap-6 text-text-muted opacity-70">
                                <div className="flex flex-col items-center gap-1">
                                    <span className="material-symbols-outlined text-2xl">verified_user</span>
                                    <span className="text-[10px] uppercase tracking-wider font-bold">Secure</span>
                                </div>
                                <div className="flex flex-col items-center gap-1">
                                    <span className="material-symbols-outlined text-2xl">local_shipping</span>
                                    <span className="text-[10px] uppercase tracking-wider font-bold">Fast</span>
                                </div>
                                <div className="flex flex-col items-center gap-1">
                                    <span className="material-symbols-outlined text-2xl">eco</span>
                                    <span className="text-[10px] uppercase tracking-wider font-bold">Organic</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    )
}
