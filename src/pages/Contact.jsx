
import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useMobileMenu } from '../context/MobileMenuContext';
import MagneticButton from '../components/MagneticButton';

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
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

            // Content Columns Animation
            gsap.from('.contact-col', {
                y: 50,
                opacity: 0,
                duration: 0.8,
                stagger: 0.2,
                ease: 'power2.out',
                delay: 0.4
            });

        }, mainRef);
        return () => ctx.revert();
    }, []);

    return (
        <div ref={mainRef} className="bg-background-light dark:bg-contact-bg-dark font-display antialiased text-gray-900 dark:text-gray-100 flex flex-col min-h-screen">
            {/* Top Navbar */}
            <header className="sticky top-0 z-50 w-full border-b border-[#38292b]/50 bg-contact-bg-dark/95 backdrop-blur-sm px-6 py-4 md:px-10 lg:px-40">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="text-primary">
                            <span className="material-symbols-outlined text-3xl">coffee_maker</span>
                        </div>
                        <h2 className="text-white text-2xl font-bold tracking-tight">The Roastery</h2>
                    </div>
                    <nav className="hidden md:flex flex-1 justify-end gap-8 items-center">
                        <div className="flex items-center gap-8">
                            <Link className="text-gray-300 hover:text-primary transition-colors text-base font-medium" to="/">Home</Link>
                            <Link className="text-gray-300 hover:text-primary transition-colors text-base font-medium" to="/menu">Menu</Link>
                            <Link className="text-white text-base font-semibold border-b-2 border-primary pb-0.5" to="#">Reservations</Link>
                            <Link className="text-gray-300 hover:text-primary transition-colors text-base font-medium" to="/contact">Contact</Link>
                        </div>
                        <div className="flex gap-3">
                            <MagneticButton>
                                <button className="bg-primary hover:bg-red-700 transition-colors text-white text-sm font-bold rounded-lg px-6 py-2.5 shadow-lg shadow-red-900/20">
                                    Book Now
                                </button>
                            </MagneticButton>
                            <button className="border border-[#38292b] hover:bg-[#38292b] transition-colors text-white text-sm font-bold rounded-lg px-6 py-2.5">
                                Login
                            </button>
                        </div>
                    </nav>
                    {/* Mobile Menu Icon */}
                    <button className="md:hidden text-white" onClick={openMenu}>
                        <span className="material-symbols-outlined">menu</span>
                    </button>
                </div>
            </header>

            <main className="flex-grow w-full max-w-[1440px] mx-auto">
                {/* Hero Section */}
                <section className="relative h-[400px] w-full flex items-center justify-center overflow-hidden">
                    <div className="absolute inset-0 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBsyNWuEHvlIlVYi1qcZxznitPihWfLovQA3o7dpV7p_gwLduiRJazQfPwVGPgTIBTZVi47ZmahiUGV_cy4ZKEP4VBnx5YgZY5N-MIgZxzj1TL5myqMBA6spNkSeG1pSYzD6DhJ1V2tyFmSBEEexo8JVb7pDobbtZL2ZUkeydKzLIp-GK-z9lIvKMAC0b3VOIxC-dmPKZAZPBApc1XwbkEPUUN7xJfRa3qcGif9oQNRNGm2MLOzqDaENRRafF0vHBBNJLrJP2gbBsc')" }} data-scroll data-scroll-speed="-0.5">
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-b from-contact-bg-dark/80 via-contact-bg-dark/60 to-contact-bg-dark"></div>
                    <div className="relative z-10 text-center px-4 max-w-3xl mx-auto mt-10 hero-content">
                        <h1 className="text-white text-5xl md:text-6xl font-black tracking-tight mb-4">Reservations</h1>
                        <p className="text-gray-300 text-lg md:text-xl font-light italic opacity-90">
                            Secure your table for an exclusive coffee tasting journey or afternoon tea experience.
                        </p>
                    </div>
                </section>

                {/* Content Container */}
                <div className="px-4 md:px-10 lg:px-40 pb-20 -mt-16 relative z-20">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                        {/* Left Column: Reservation Form */}
                        <div className="lg:col-span-7 xl:col-span-8 contact-col">
                            <div className="bg-contact-paper-dark border border-[#38292b] rounded-lg shadow-2xl overflow-hidden">
                                <div className="p-6 md:p-8 border-b border-[#38292b]">
                                    <h2 className="text-2xl text-white font-bold mb-2">Book a Table</h2>
                                    <p className="text-[#b89da2] text-sm">Select your service, date, and party size below.</p>
                                </div>
                                <form className="p-6 md:p-8 space-y-8">
                                    {/* Service Type Selection */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <label className="cursor-pointer group">
                                            <input defaultChecked className="peer sr-only" name="service_type" type="radio" />
                                            <div className="relative flex flex-col items-center p-4 rounded-lg border border-[#38292b] bg-[#181112] hover:bg-[#201618] peer-checked:border-primary peer-checked:bg-[#2a1a1c] transition-all">
                                                <span className="material-symbols-outlined text-[#b89da2] peer-checked:text-primary mb-2 text-3xl">coffee</span>
                                                <span className="text-white font-semibold">Coffee Tasting</span>
                                                <span className="text-xs text-[#b89da2] mt-1">45 mins • $25pp</span>
                                                <div className="absolute top-3 right-3 opacity-0 peer-checked:opacity-100 text-primary">
                                                    <span className="material-symbols-outlined text-lg">check_circle</span>
                                                </div>
                                            </div>
                                        </label>
                                        <label className="cursor-pointer group">
                                            <input className="peer sr-only" name="service_type" type="radio" />
                                            <div className="relative flex flex-col items-center p-4 rounded-lg border border-[#38292b] bg-[#181112] hover:bg-[#201618] peer-checked:border-primary peer-checked:bg-[#2a1a1c] transition-all">
                                                <span className="material-symbols-outlined text-[#b89da2] peer-checked:text-primary mb-2 text-3xl">bakery_dining</span>
                                                <span className="text-white font-semibold">Afternoon Tea</span>
                                                <span className="text-xs text-[#b89da2] mt-1">90 mins • $45pp</span>
                                                <div className="absolute top-3 right-3 opacity-0 peer-checked:opacity-100 text-primary">
                                                    <span className="material-symbols-outlined text-lg">check_circle</span>
                                                </div>
                                            </div>
                                        </label>
                                    </div>
                                    {/* Date and Guests */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-gray-300 block">Date</label>
                                            <div className="relative">
                                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                    <span className="material-symbols-outlined text-gray-500 text-xl">calendar_today</span>
                                                </div>
                                                <input className="bg-[#181112] border border-[#38292b] text-white text-sm rounded-lg focus:ring-primary focus:border-primary block w-full pl-10 p-3 placeholder-gray-500 appearance-none [color-scheme:dark]" type="date" />
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-gray-300 block">Guests</label>
                                            <div className="relative">
                                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                    <span className="material-symbols-outlined text-gray-500 text-xl">group</span>
                                                </div>
                                                <select className="bg-[#181112] border border-[#38292b] text-white text-sm rounded-lg focus:ring-primary focus:border-primary block w-full pl-10 p-3 appearance-none">
                                                    <option>2 People</option>
                                                    <option>3 People</option>
                                                    <option>4 People</option>
                                                    <option>5 People</option>
                                                    <option>6+ (Please call)</option>
                                                </select>
                                                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                                                    <span className="material-symbols-outlined text-gray-500">expand_more</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    {/* Time Selection Pills */}
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-300 block">Available Times</label>
                                        <div className="flex flex-wrap gap-3">
                                            <button className="px-4 py-2 rounded-full border border-[#38292b] text-white hover:border-primary hover:bg-primary/10 text-sm font-medium transition-colors" type="button">10:00 AM</button>
                                            <button className="px-4 py-2 rounded-full border border-primary bg-primary text-white text-sm font-bold shadow-md shadow-red-900/30" type="button">12:30 PM</button>
                                            <button className="px-4 py-2 rounded-full border border-[#38292b] text-white hover:border-primary hover:bg-primary/10 text-sm font-medium transition-colors" type="button">02:00 PM</button>
                                            <button className="px-4 py-2 rounded-full border border-[#38292b] text-white hover:border-primary hover:bg-primary/10 text-sm font-medium transition-colors" type="button">04:30 PM</button>
                                            <button className="px-4 py-2 rounded-full border border-[#38292b] text-gray-500 cursor-not-allowed text-sm font-medium bg-[#1a1214] border-dashed" type="button">06:00 PM</button>
                                        </div>
                                    </div>
                                    {/* Contact Info Inputs */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-[#38292b]">
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-gray-300 block">Full Name</label>
                                            <input className="bg-[#181112] border border-[#38292b] text-white text-sm rounded-lg focus:ring-primary focus:border-primary block w-full p-3 placeholder-gray-600" placeholder="John Doe" type="text" />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-gray-300 block">Email Address</label>
                                            <input className="bg-[#181112] border border-[#38292b] text-white text-sm rounded-lg focus:ring-primary focus:border-primary block w-full p-3 placeholder-gray-600" placeholder="john@example.com" type="email" />
                                        </div>
                                        <div className="md:col-span-2 space-y-2">
                                            <label className="text-sm font-medium text-gray-300 block">Special Requests (Optional)</label>
                                            <textarea className="bg-[#181112] border border-[#38292b] text-white text-sm rounded-lg focus:ring-primary focus:border-primary block w-full p-3 placeholder-gray-600 resize-none" placeholder="Allergies, special occasions, etc." rows="3"></textarea>
                                        </div>
                                    </div>
                                    <MagneticButton>
                                        <button className="w-full bg-primary hover:bg-red-700 text-white font-bold py-4 px-6 rounded-lg transition-all transform active:scale-[0.99] shadow-lg shadow-red-900/40 text-lg tracking-wide flex items-center justify-center gap-2" type="button">
                                            <span className="material-symbols-outlined">restaurant</span>
                                            Request Booking
                                        </button>
                                    </MagneticButton>
                                    <p className="text-xs text-center text-gray-500">By booking, you agree to our cancellation policy. Reservations are held for 15 minutes.</p>
                                </form>
                            </div>
                        </div>

                        {/* Right Column: Contact & Info */}
                        <div className="lg:col-span-5 xl:col-span-4 space-y-6 contact-col">
                            {/* Contact Card */}
                            <div className="bg-contact-paper-dark border border-[#38292b] rounded-lg shadow-xl p-8 flex flex-col items-center text-center space-y-6">
                                <div className="w-16 h-16 rounded-full bg-[#181112] border border-[#38292b] flex items-center justify-center mb-2">
                                    <span className="material-symbols-outlined text-gold-muted text-3xl">storefront</span>
                                </div>
                                <div>
                                    <h3 className="text-white text-xl font-bold mb-1">The Roastery</h3>
                                    <p className="text-[#b89da2] italic font-serif text-lg">Est. 1924</p>
                                </div>
                                <div className="w-full h-px bg-[#38292b]"></div>
                                <div className="space-y-4 w-full">
                                    <div className="flex items-start gap-4 text-left">
                                        <div className="bg-[#181112] p-2 rounded-md border border-[#38292b] shrink-0">
                                            <span className="material-symbols-outlined text-gold-muted text-xl block">location_on</span>
                                        </div>
                                        <div>
                                            <p className="text-white font-medium">Visit Us</p>
                                            <p className="text-gray-400 text-sm leading-relaxed">42 Vintage Lane<br />Old Town District, NY 10012</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-4 text-left">
                                        <div className="bg-[#181112] p-2 rounded-md border border-[#38292b] shrink-0">
                                            <span className="material-symbols-outlined text-gold-muted text-xl block">schedule</span>
                                        </div>
                                        <div>
                                            <p className="text-white font-medium">Opening Hours</p>
                                            <p className="text-gray-400 text-sm">Mon-Fri: 08:00 - 18:00<br />Sat-Sun: 09:00 - 20:00</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-4 text-left">
                                        <div className="bg-[#181112] p-2 rounded-md border border-[#38292b] shrink-0">
                                            <span className="material-symbols-outlined text-gold-muted text-xl block">call</span>
                                        </div>
                                        <div>
                                            <p className="text-white font-medium">Contact</p>
                                            <p className="text-gray-400 text-sm">+1 (555) 123-4567<br />hello@theroastery.com</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="w-full h-px bg-[#38292b] mt-2"></div>
                                <div className="flex gap-4">
                                    <Link className="w-10 h-10 rounded-full border border-[#38292b] flex items-center justify-center text-gold-muted hover:bg-gold-muted hover:text-[#181112] transition-colors" to="#">
                                        <span className="material-symbols-outlined text-lg">public</span>
                                    </Link>
                                    <Link className="w-10 h-10 rounded-full border border-[#38292b] flex items-center justify-center text-gold-muted hover:bg-gold-muted hover:text-[#181112] transition-colors" to="#">
                                        <span className="material-symbols-outlined text-lg">photo_camera</span>
                                    </Link>
                                    <Link className="w-10 h-10 rounded-full border border-[#38292b] flex items-center justify-center text-gold-muted hover:bg-gold-muted hover:text-[#181112] transition-colors" to="#">
                                        <span className="material-symbols-outlined text-lg">mail</span>
                                    </Link>
                                </div>
                            </div>

                            {/* Minimalist Map */}
                            <div className="rounded-lg overflow-hidden border border-[#38292b] shadow-lg h-64 w-full relative group">
                                <div className="absolute inset-0 bg-cover bg-center grayscale contrast-[1.2] opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700 ease-in-out" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCA8hmHpCSidzxU-HlgDf37a7QI2yIhw4sKpwZAp8ohIsx_WKimhx6OGcpBoH_nA2ufEZYse4U3mPDR8uI8Jg5Z78SrPm_MdFcMsfmRxpScWA8f60LY4fhNNNhRY7cYJhoNcEuF_utJ_9bCQU69lTD5X2THGFZPgm2FJ8EnUXAihY3ANt80UgolJmbcGFdPrTJVIylJtgKK45L0BY6J1D9ismcCJvG15lXpBKgI6772LvmbUKb5Rp-JAHPuNwnp-sbH-gi8RBNIM8M')" }}>
                                </div>
                                <div className="absolute inset-0 bg-gradient-to-t from-[#181112] via-transparent to-transparent opacity-90"></div>
                                <div className="absolute bottom-4 left-4 right-4 bg-[#181112]/90 backdrop-blur-sm border border-[#38292b] p-3 rounded-lg flex justify-between items-center">
                                    <div>
                                        <p className="text-white text-xs font-bold uppercase tracking-wider">Find Us</p>
                                        <p className="text-gray-400 text-xs">View on Google Maps</p>
                                    </div>
                                    <span className="material-symbols-outlined text-primary">arrow_forward</span>
                                </div>
                                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                                    <span className="material-symbols-outlined text-primary text-4xl drop-shadow-lg">location_on</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Pre-Footer Image Strip */}
                <div className="w-full grid grid-cols-2 md:grid-cols-4 h-48 md:h-64 border-t border-[#38292b] opacity-80">
                    <div className="bg-cover bg-center" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBcGUsp9TyB27Hi6TesQpcLkl8uhC8uPO731FZ2ms_zN470-FK6JHhuatU5FyYWn2dYWq314USLaVZX5iYSK62XN3lCihELyIdUYoNuqzTRCA7-cIjsMequL-FbMJ5s_TWY_PQs5AF-DlCzYpiDeSJOpGcTFXE0Awvwd4taHSc_yNVlORv0XkK2sXywQ5lZFbUHx4CBePQAYvIDZ2R2G3W3m0hKmKfO0zOuCAIpvcPsXRbW1rhHEhEsPIMT5cFrx17aRo4lI5eRJc4')" }}></div>
                    <div className="bg-cover bg-center" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAkvqjyuXAdqmP19z_J1KYSS5ydSMeq1lEEwVqdWcQ1csqOY72NOIdayp79tDbFEhp9n1vDdp27tSHVrrXlGKeybJR4mD30K2RNOqqbagWlzQcYj_uVX_AhJswUYhYRnb2RRdx76aWIKxjwlgfaHIE_bU4m-37EP0b0Eh5CMOn4i7XfhLWWrhicZS0hYNdMe2OJOEJVAg_GSj5nvD1E5oIoopZNj8NEEx-wIpY-DemsglB0PEGxbXQQyluluosj7hWAgkX75UeffHQ')" }}></div>
                    <div className="bg-cover bg-center" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDgPn6kDEjwJDc5CoJYB7ECz0v3WGLmaWcsDFUOGw6ukDLt7lABAuFLEz0m6TvE5nLMpra-Af8RuybBoeup6sWpmK-qWtMjO6gtbRbQRdvpiz6wA3vwQqXWY5ih1rrtfKySdwj_-c_m3Oh061kHM2G2F76jaH84mIS2t0PEtX1KHnL5Aikz-979yuDHPCZjK5Im65ZC--_BxJC7C7GqDmMO7tL9fLRM97T1tCVmLDQkGYFj0Aj1d5-a1SIR-QgEmX1r7gFDmtKIArA')" }}></div>
                    <div className="bg-cover bg-center" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAJjyWwyqhJh5VXfXuZPacpxtMsUjqiDp6BWfCuOAMHfXQUWP41DZ2jTO5gTasdROsQm1M98ucwlpEMyaLzmBCUSp2vRDnjkoQnd8I0DsH31b9bl-yBzW4MzeVjg6pzODKsnXiED9FnQGtQu3xv2FHGaGMzUsgPBpZ_Lr7l-j_iKvKBCF_YFqiwD7FRAG4-3QJfOfgViK0MBYoU2Yy4Ug5kmjom6SlzYfgWPmp4kjR8G33N_2KycF4PFZ05kDs1Nw4xVYVTJikWveE')" }}></div>
                </div>
            </main>

            {/* Footer */}
            <footer className="bg-[#181112] border-t border-[#38292b] py-12 px-6 md:px-10 lg:px-40">
                <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="flex flex-col items-center md:items-start gap-1">
                        <p className="text-white font-bold text-xl tracking-tight">The Roastery</p>
                        <p className="text-gray-500 text-sm">© 2024 All rights reserved.</p>
                    </div>
                    <div className="flex gap-8 text-sm font-medium">
                        <Link className="text-gray-400 hover:text-white transition-colors" to="#">Privacy</Link>
                        <Link className="text-gray-400 hover:text-white transition-colors" to="#">Terms</Link>
                        <Link className="text-gray-400 hover:text-white transition-colors" to="#">Sitemap</Link>
                    </div>
                </div>
            </footer>
        </div>
    )
}
