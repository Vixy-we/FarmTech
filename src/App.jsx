import React, { useState, useEffect } from 'react';
import {
    Leaf,
    Sun,
    CloudRain,
    Bug,
    Wind,
    TrendingDown,
    CheckCircle2,
    XCircle,
    ArrowRight,
    Menu,
    X,
    MapPin,
    Phone,
    Mail
} from 'lucide-react';

const App = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    // Handle scroll for navbar shadow
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
            setMobileMenuOpen(false);
        }
    };

    return (
        <div className="font-sans bg-[#F9F8F4] text-gray-800 selection:bg-[#EF9F27] selection:text-[#173404]">
            {/* Import Custom Fonts */}
            <style dangerouslySetInnerHTML={{
                __html: `
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,700&family=Playfair+Display:wght@400;600;700&display=swap');
        .font-serif { font-family: 'Playfair Display', serif; }
        .font-sans { font-family: 'DM Sans', sans-serif; }
      `}} />

            {/* 1. Navigation Bar */}
            <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-[#173404] shadow-lg py-3' : 'bg-[#173404] py-5'}`}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center">
                        {/* Logo */}
                        <div className="flex items-center cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                            <div className="relative flex items-center justify-center w-10 h-10 mr-2">
                                <Sun className="absolute text-[#EF9F27] w-8 h-8" />
                                <Leaf className="absolute text-[#173404] w-4 h-4 fill-current z-10" />
                            </div>
                            <span className="font-serif text-2xl font-bold text-[#F9F8F4] tracking-wide">FarmTech</span>
                        </div>

                        {/* Desktop Links */}
                        <div className="hidden md:flex items-center space-x-8">
                            {['Problem', 'Solution', 'Crops', 'Economics'].map((item) => (
                                <button
                                    key={item}
                                    onClick={() => scrollToSection(item.toLowerCase())}
                                    className="text-gray-200 hover:text-[#EF9F27] font-medium transition-colors"
                                >
                                    {item}
                                </button>
                            ))}
                            <button
                                onClick={() => scrollToSection('contact')}
                                className="bg-[#EF9F27] text-[#173404] px-6 py-2 rounded-full font-bold hover:bg-yellow-400 transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                            >
                                Get in Touch
                            </button>
                        </div>

                        {/* Mobile Menu Button */}
                        <div className="md:hidden flex items-center">
                            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-[#F9F8F4] focus:outline-none">
                                {mobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile Menu */}
                {mobileMenuOpen && (
                    <div className="md:hidden absolute top-full left-0 w-full bg-[#173404] shadow-xl pb-6 pt-2 px-4 flex flex-col space-y-4 border-t border-[#254d0a]">
                        {['Problem', 'Solution', 'Crops', 'Economics', 'Contact'].map((item) => (
                            <button
                                key={item}
                                onClick={() => scrollToSection(item.toLowerCase())}
                                className="text-gray-200 hover:text-[#EF9F27] font-medium text-left text-lg py-2"
                            >
                                {item}
                            </button>
                        ))}
                    </div>
                )}
            </nav>

            {/* 2. Hero Section */}
            <section className="relative bg-[#173404] pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
                {/* Decorative Radial Glow */}
                <div className="absolute top-10 right-[-10%] w-[500px] h-[500px] bg-[#EF9F27] opacity-20 rounded-full blur-[100px] pointer-events-none"></div>
                {/* Decorative Sun Ring */}
                <div className="absolute top-20 right-10 w-96 h-96 border-4 border-dashed border-[#EF9F27]/30 rounded-full animate-spin-slow pointer-events-none" style={{ animationDuration: '60s' }}></div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="max-w-3xl">
                        <div className="inline-block px-4 py-1 rounded-full bg-[#254d0a] text-[#EF9F27] font-medium text-sm mb-6 border border-[#EF9F27]/20">
                            Developing the Future of Agri-Tech in UP
                        </div>
                        <h1 className="font-serif text-5xl lg:text-7xl font-bold text-[#F9F8F4] leading-tight mb-6">
                            Dry Smarter, <br /><span className="text-[#EF9F27]">Sell Better.</span>
                        </h1>
                        <p className="text-xl text-gray-300 mb-10 max-w-2xl leading-relaxed">
                            FarmTech is developing an all-weather hybrid solar crop dryer that reduces post-harvest losses and helps UP farmers earn up to 20% more per kilogram.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 mb-16">
                            <button onClick={() => scrollToSection('solution')} className="bg-[#EF9F27] text-[#173404] px-8 py-4 rounded-full font-bold text-lg hover:bg-yellow-400 transition-all shadow-xl hover:shadow-2xl flex justify-center items-center group">
                                See How It Works
                                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </button>
                            <button onClick={() => scrollToSection('economics')} className="border-2 border-[#EF9F27] text-[#EF9F27] px-8 py-4 rounded-full font-bold text-lg hover:bg-[#EF9F27]/10 transition-all flex justify-center items-center">
                                View Economics
                            </button>
                        </div>
                    </div>
                </div>

                {/* Key Stats Bar */}
                <div className="absolute bottom-0 w-full bg-[#112703]/80 backdrop-blur-md border-t border-[#254d0a]">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center md:text-left divide-x divide-[#254d0a]/50">
                            <div className="px-4">
                                <div className="text-2xl font-bold text-[#EF9F27] mb-1 font-serif">₹90,000 Cr+</div>
                                <div className="text-sm text-gray-300">India's annual post-harvest losses</div>
                            </div>
                            <div className="px-4">
                                <div className="text-2xl font-bold text-[#EF9F27] mb-1 font-serif">20%+</div>
                                <div className="text-sm text-gray-300">Higher price for quality-dried crops</div>
                            </div>
                            <div className="px-4">
                                <div className="text-2xl font-bold text-[#EF9F27] mb-1 font-serif">6–10 hours</div>
                                <div className="text-sm text-gray-300">Drying time vs 2–3 days open sun</div>
                            </div>
                            <div className="px-4">
                                <div className="text-2xl font-bold text-[#EF9F27] mb-1 font-serif">1 Season</div>
                                <div className="text-sm text-gray-300">Estimated payback period</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. Problem Section */}
            <section id="problem" className="py-24 bg-[#F9F8F4]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="mb-16">
                        <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#173404] mb-4">Open sun drying is costing farmers dearly</h2>
                        <div className="w-24 h-1 bg-[#EF9F27]"></div>
                    </div>

                    <div className="grid lg:grid-cols-3 gap-12 items-center">
                        <div className="lg:col-span-2 grid sm:grid-cols-2 gap-6">
                            {[
                                { icon: <CloudRain className="w-8 h-8 text-[#173404]" />, title: "Weather Unpredictability", desc: "Sudden rain ruins partially dried batches." },
                                { icon: <Bug className="w-8 h-8 text-[#173404]" />, title: "Dust & Insect Contamination", desc: "Open drying exposes crops to pollution." },
                                { icon: <Wind className="w-8 h-8 text-[#173404]" />, title: "Uneven Drying & Mold", desc: "Bottom layers stay wet, leading to fungal growth." },
                                { icon: <TrendingDown className="w-8 h-8 text-[#173404]" />, title: "Lower Market Prices", desc: "Poorly dried crops fetch ₹20–40/kg less at mandis." }
                            ].map((item, idx) => (
                                <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-gray-100">
                                    <div className="bg-[#EF9F27]/20 w-14 h-14 rounded-full flex items-center justify-center mb-4">
                                        {item.icon}
                                    </div>
                                    <h3 className="font-bold text-lg text-gray-900 mb-2">{item.title}</h3>
                                    <p className="text-gray-600">{item.desc}</p>
                                </div>
                            ))}
                        </div>

                        {/* Right side data card */}
                        <div className="bg-[#173404] text-[#F9F8F4] rounded-3xl p-8 lg:p-10 shadow-xl relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-[#EF9F27] opacity-10 rounded-bl-full pointer-events-none"></div>
                            <h3 className="font-serif text-2xl font-bold text-[#EF9F27] mb-6">The Real Cost of Losses</h3>
                            <ul className="space-y-6">
                                <li className="flex items-start">
                                    <div className="w-2 h-2 rounded-full bg-[#EF9F27] mt-2 mr-4 flex-shrink-0"></div>
                                    <p className="text-gray-300"><strong>6–18%</strong> post-harvest loss in fruits & vegetables (MoFPI, Govt. of India)</p>
                                </li>
                                <li className="flex items-start">
                                    <div className="w-2 h-2 rounded-full bg-[#EF9F27] mt-2 mr-4 flex-shrink-0"></div>
                                    <p className="text-gray-300"><strong>₹90,000 Cr+</strong> annual value of losses (NABARD)</p>
                                </li>
                                <li className="flex items-start">
                                    <div className="w-2 h-2 rounded-full bg-[#EF9F27] mt-2 mr-4 flex-shrink-0"></div>
                                    <p className="text-gray-300"><strong>30–40°C</strong> open rooftop temperature — insufficient for spices</p>
                                </li>
                                <li className="flex items-start">
                                    <div className="w-2 h-2 rounded-full bg-[#EF9F27] mt-2 mr-4 flex-shrink-0"></div>
                                    <p className="text-gray-300">UP is India's <strong>#1 mango producer</strong> and a major spice-growing belt</p>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* 4. Product / Solution Section */}
            <section id="solution" className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#173404] mb-4">FarmTech Hybrid Solar Crop Dryer</h2>
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto">An affordable, scalable, and weather-proof solution currently in development.</p>
                    </div>

                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        {/* Left: Illustration */}
                        <div className="relative bg-[#F9F8F4] p-8 rounded-3xl border border-gray-200">
                            <svg viewBox="0 0 400 400" className="w-full h-auto drop-shadow-xl filter">
                                {/* Sun */}
                                <circle cx="340" cy="60" r="35" fill="#EF9F27" opacity="0.9" />
                                <path d="M340 10 L340 25 M340 95 L340 110 M290 60 L305 60 M375 60 L390 60" stroke="#EF9F27" strokeWidth="4" strokeLinecap="round" />

                                {/* Solar Panel Top */}
                                <polygon points="60,150 340,100 350,110 70,160" fill="#2d3748" />
                                <path d="M110 140 L310 105" stroke="#4a5568" strokeWidth="2" strokeDasharray="4,4" />
                                <path d="M160 130 L320 100" stroke="#4a5568" strokeWidth="2" strokeDasharray="4,4" />

                                {/* Main Body */}
                                <rect x="70" y="160" width="270" height="200" fill="#f8fafc" stroke="#173404" strokeWidth="6" rx="8" />

                                {/* Trays */}
                                <line x1="90" y1="210" x2="320" y2="210" stroke="#EF9F27" strokeWidth="5" strokeDasharray="10,5" strokeLinecap="round" />
                                <line x1="90" y1="260" x2="320" y2="260" stroke="#EF9F27" strokeWidth="5" strokeDasharray="10,5" strokeLinecap="round" />
                                <line x1="90" y1="310" x2="320" y2="310" stroke="#EF9F27" strokeWidth="5" strokeDasharray="10,5" strokeLinecap="round" />

                                {/* Crop on trays (Dots) */}
                                <circle cx="120" cy="205" r="3" fill="#173404" /><circle cx="150" cy="205" r="3" fill="#173404" /><circle cx="200" cy="205" r="3" fill="#173404" /><circle cx="250" cy="205" r="3" fill="#173404" />
                                <circle cx="130" cy="255" r="3" fill="#173404" /><circle cx="180" cy="255" r="3" fill="#173404" /><circle cx="220" cy="255" r="3" fill="#173404" /><circle cx="280" cy="255" r="3" fill="#173404" />

                                {/* Backup Coil Box */}
                                <rect x="50" y="300" width="40" height="50" fill="#173404" rx="4" />
                                <path d="M60 310 Q 70 325 60 340" stroke="#EF9F27" strokeWidth="3" fill="none" />

                                {/* Temperature Display */}
                                <rect x="290" y="170" width="60" height="30" fill="#1a202c" rx="4" />
                                <text x="298" y="191" fill="#EF9F27" fontFamily="monospace" fontSize="16" fontWeight="bold">55°C</text>

                                {/* Wheels */}
                                <circle cx="110" cy="375" r="16" fill="#4a5568" stroke="#1a202c" strokeWidth="4" />
                                <circle cx="300" cy="375" r="16" fill="#4a5568" stroke="#1a202c" strokeWidth="4" />

                                {/* Airflow Arrows */}
                                <path d="M 200 350 L 200 280" stroke="#48bb78" strokeWidth="3" fill="none" strokeDasharray="6,4" opacity="0.8" />
                                <polygon points="195,285 200,275 205,285" fill="#48bb78" />

                                <path d="M 200 240 L 200 170" stroke="#48bb78" strokeWidth="3" fill="none" strokeDasharray="6,4" opacity="0.8" />
                                <polygon points="195,175 200,165 205,175" fill="#48bb78" />

                                {/* Polycarbonate Glass overlay */}
                                <polygon points="75,165 170,165 75,355" fill="#e2e8f0" opacity="0.3" />
                            </svg>

                            {/* Labels */}
                            <div className="absolute top-4 left-4 bg-white px-3 py-1 rounded-full text-xs font-bold text-gray-700 shadow border">Solar Collector</div>
                            <div className="absolute bottom-16 right-4 bg-white px-3 py-1 rounded-full text-xs font-bold text-gray-700 shadow border">Mesh Trays</div>
                            <div className="absolute bottom-4 left-4 bg-white px-3 py-1 rounded-full text-xs font-bold text-gray-700 shadow border">Wheels</div>
                        </div>

                        {/* Right: Features */}
                        <div>
                            <div className="space-y-8">
                                {[
                                    { title: "Dual-mode Hybrid Heating", desc: "Solar primary, electric thermostat backup ensures uninterrupted drying." },
                                    { title: "Enclosed Hygienic Chamber", desc: "Polycarbonate cover, zero contamination from dust, insects, or rain." },
                                    { title: "Multi-Layer Tray System", desc: "3–5 stainless steel mesh trays for uniform airflow and maximum capacity." },
                                    { title: "Portable with Wheels", desc: "Lightweight aluminum frame, easily move it anywhere on the farm." },
                                    { title: "50–150 kg Per Batch", desc: "Scales up to 300 kg for cooperative-level units to meet higher demand." }
                                ].map((feature, idx) => (
                                    <div key={idx} className="flex group">
                                        <div className="flex-shrink-0 mr-6">
                                            <div className="w-12 h-12 rounded-full bg-[#F9F8F4] text-[#173404] flex items-center justify-center font-bold font-serif text-xl border-2 border-[#173404] group-hover:bg-[#173404] group-hover:text-[#EF9F27] transition-colors">
                                                {idx + 1}
                                            </div>
                                        </div>
                                        <div>
                                            <h4 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h4>
                                            <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 5. Comparison Section */}
            <section className="py-24 bg-[#F9F8F4]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#173404] mb-4">Old method vs FarmTech Dryer</h2>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8 lg:gap-12 max-w-5xl mx-auto">
                        {/* Left Card: Traditional */}
                        <div className="bg-white rounded-3xl p-8 border border-gray-200 shadow-sm opacity-90">
                            <h3 className="text-2xl font-bold text-gray-700 mb-6 pb-4 border-b border-gray-100">Traditional Open Sun Drying</h3>
                            <ul className="space-y-4">
                                {[
                                    "2–3 day drying time",
                                    "High contamination risk (dust/bugs)",
                                    "High rain risk (spoilage)",
                                    "Uneven drying & mold risk",
                                    "Low color & nutrient retention",
                                    "₹140–150/kg chili market price",
                                    "30–35°C inconsistent temperature"
                                ].map((item, i) => (
                                    <li key={i} className="flex items-start text-gray-600">
                                        <XCircle className="w-6 h-6 text-red-400 mr-3 flex-shrink-0" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Right Card: FarmTech */}
                        <div className="bg-[#173404] rounded-3xl p-8 shadow-xl transform md:-translate-y-4 relative">
                            <div className="absolute -top-4 -right-4 bg-[#EF9F27] text-[#173404] text-sm font-bold px-4 py-1 rounded-full transform rotate-3 shadow-md">
                                The Superior Choice
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-6 pb-4 border-b border-[#254d0a]">FarmTech Hybrid Dryer</h3>
                            <ul className="space-y-4">
                                {[
                                    "6–10 hour rapid drying",
                                    "Zero contamination (enclosed)",
                                    "Electrical backup for rainy days",
                                    "Uniform airflow (mesh trays)",
                                    "High quality, color, and aroma retained",
                                    "₹170–180/kg chili market price",
                                    "50–70°C controlled temperature"
                                ].map((item, i) => (
                                    <li key={i} className="flex items-start text-gray-200">
                                        <CheckCircle2 className="w-6 h-6 text-[#EF9F27] mr-3 flex-shrink-0" />
                                        <span className="font-medium">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* 6. Compatible Crops Section */}
            <section id="crops" className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="mb-16">
                        <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#173404] mb-4">Built for high-value UP crops</h2>
                        <p className="text-lg text-gray-600">Maximizing returns on the state's most vital agricultural produce.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[
                            { emoji: "🌶️", name: "Red Chili", detail: "Bundelkhand region, color-sensitive", tag: "Primary", tagColor: "bg-[#EF9F27]/20 text-[#173404]" },
                            { emoji: "🟡", name: "Turmeric", detail: "Curcumin retention critical", tag: "Primary", tagColor: "bg-[#EF9F27]/20 text-[#173404]" },
                            { emoji: "🥭", name: "Mango Slices", detail: "Malihabad belt, for aam papad & export", tag: "Primary", tagColor: "bg-[#EF9F27]/20 text-[#173404]" },
                            { emoji: "🧅", name: "Onion Flakes", detail: "Value-added processing", tag: "Primary", tagColor: "bg-[#EF9F27]/20 text-[#173404]" },
                            { emoji: "🫚", name: "Ginger", detail: "Dried for powder or export", tag: "Primary", tagColor: "bg-[#EF9F27]/20 text-[#173404]" },
                            { emoji: "🥜", name: "Groundnut", detail: "High moisture at harvest, aflatoxin risk", tag: "Secondary", tagColor: "bg-gray-100 text-gray-600" },
                            { emoji: "🌿", name: "Medicinal Herbs", detail: "Tulsi, Moringa, Ashwagandha", tag: "Secondary", tagColor: "bg-gray-100 text-gray-600" },
                            { emoji: "🌽", name: "Maize", detail: "Seasonal, rainy season use", tag: "Secondary", tagColor: "bg-gray-100 text-gray-600" }
                        ].map((crop, idx) => (
                            <div key={idx} className="bg-[#F9F8F4] border border-gray-200 rounded-2xl p-6 hover:-translate-y-1 transition-transform hover:shadow-lg">
                                <div className="text-4xl mb-4">{crop.emoji}</div>
                                <div className="flex justify-between items-start mb-2">
                                    <h3 className="font-bold text-xl text-gray-900">{crop.name}</h3>
                                </div>
                                <p className="text-sm text-gray-600 mb-4 h-10">{crop.detail}</p>
                                <span className={`text-xs font-bold px-3 py-1 rounded-full inline-block ${crop.tagColor}`}>
                                    {crop.tag} Focus
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 7. How It Works Section */}
            <section className="py-24 bg-[#173404] text-white overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-20">
                        <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#F9F8F4] mb-4">Simple to operate, powerful by design</h2>
                    </div>

                    <div className="relative">
                        {/* Connecting line (Desktop) */}
                        <div className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-[#254d0a] -translate-y-1/2 z-0"></div>

                        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10">
                            {[
                                { step: "1", title: "Load the Trays", desc: "Spread crop on mesh trays, stack in chamber." },
                                { step: "2", title: "Solar Heats Chamber", desc: "Absorber plate naturally reaches 50–70°C." },
                                { step: "3", title: "Airflow Removes Moisture", desc: "Hot air rises through trays, exits via vent." },
                                { step: "4", title: "Backup Kicks In", desc: "Electric coil activates via thermostat if temp drops." }
                            ].map((item, idx) => (
                                <div key={idx} className="relative text-center">
                                    <div className="w-16 h-16 mx-auto bg-[#EF9F27] text-[#173404] rounded-full flex items-center justify-center font-bold text-2xl font-serif mb-6 shadow-[0_0_0_8px_rgba(23,52,4,1)]">
                                        {item.step}
                                    </div>
                                    <h3 className="text-xl font-bold text-[#F9F8F4] mb-3">{item.title}</h3>
                                    <p className="text-gray-400 text-sm leading-relaxed px-4">{item.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* 8. Business Model Section */}
            <section className="py-24 bg-[#F9F8F4]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#173404] mb-4">Multiple ways to deploy FarmTech</h2>
                        <p className="text-lg text-gray-600">Proposed business avenues for launch and scale.</p>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                        {[
                            { icon: "🛒", title: "Direct Unit Sales" },
                            { icon: "🔄", title: "Seasonal Rental" },
                            { icon: "🤝", title: "FPO Bulk Partnerships" },
                            { icon: "🏛️", title: "Govt. Subsidy Tie-ups" },
                            { icon: "🏭", title: "Processor Sales" },
                            { icon: "🌱", title: "NGO & Rural Programs" }
                        ].map((model, idx) => (
                            <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm text-center border border-gray-100 hover:border-[#EF9F27]/50 transition-colors cursor-default">
                                <div className="text-4xl mb-4">{model.icon}</div>
                                <h3 className="font-bold text-gray-900">{model.title}</h3>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 9. Unit Economics Section */}
            <section id="economics" className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="mb-16">
                        <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#173404] mb-4">The numbers make sense</h2>
                        <p className="text-lg text-gray-600">Projected costs and ROI for the small-scale farmer.</p>
                    </div>

                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        {/* Component Cost Table */}
                        <div className="bg-[#F9F8F4] p-8 rounded-3xl border border-gray-200 overflow-x-auto">
                            <h3 className="font-bold text-2xl text-gray-900 mb-6">Estimated Bill of Materials</h3>
                            <table className="w-full text-left border-collapse">
                                <tbody>
                                    {[
                                        ["Frame", "₹2,000"],
                                        ["Polycarbonate Sheet", "₹1,500"],
                                        ["Drying Trays", "₹2,000"],
                                        ["Insulation", "₹1,000"],
                                        ["Solar Fan", "₹1,500"],
                                        ["Electric Coil + Thermostat", "₹2,500"],
                                        ["Wiring & Misc", "₹1,000"]
                                    ].map((row, idx) => (
                                        <tr key={idx} className="border-b border-gray-200">
                                            <td className="py-4 text-gray-700 font-medium">{row[0]}</td>
                                            <td className="py-4 text-right text-gray-900 font-bold">{row[1]}</td>
                                        </tr>
                                    ))}
                                    <tr className="bg-gray-100/50">
                                        <td className="py-4 text-gray-900 font-bold px-2">Total Manufacturing Cost</td>
                                        <td className="py-4 text-right text-gray-900 font-bold px-2">₹11,500 – ₹13,000</td>
                                    </tr>
                                </tbody>
                            </table>
                            <div className="mt-6 flex justify-between items-center bg-[#173404]/5 p-4 rounded-xl border border-[#173404]/10">
                                <div>
                                    <div className="text-sm text-gray-600">Proposed Selling Price</div>
                                    <div className="text-xl font-bold text-[#173404]">₹15,000 – ₹17,000</div>
                                </div>
                                <div className="text-right">
                                    <div className="text-sm text-gray-600">Profit Margin</div>
                                    <div className="text-xl font-bold text-[#EF9F27]">~30–40%</div>
                                </div>
                            </div>
                        </div>

                        {/* ROI Card */}
                        <div className="bg-[#173404] text-white rounded-3xl p-10 shadow-2xl relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-48 h-48 bg-[#EF9F27] opacity-10 rounded-full translate-x-10 -translate-y-10"></div>

                            <h3 className="font-serif text-3xl font-bold text-[#EF9F27] mb-8">Farmer ROI (Chili)</h3>

                            <div className="space-y-6 mb-10">
                                <div className="flex justify-between items-end border-b border-[#254d0a] pb-4">
                                    <span className="text-gray-300 text-lg">Dryer Cost</span>
                                    <span className="text-2xl font-bold">₹15,000</span>
                                </div>
                                <div className="flex justify-between items-end border-b border-[#254d0a] pb-4">
                                    <span className="text-gray-300 text-lg">Extra income per kg</span>
                                    <span className="text-2xl font-bold">₹25–30</span>
                                </div>
                                <div className="flex justify-between items-end border-b border-[#254d0a] pb-4">
                                    <span className="text-gray-300 text-lg">Crop dried per season</span>
                                    <span className="text-2xl font-bold">~600–800 kg</span>
                                </div>
                                <div className="flex justify-between items-end border-b border-[#254d0a] pb-4">
                                    <span className="text-[#EF9F27] font-bold text-lg">Extra seasonal income</span>
                                    <span className="text-3xl font-bold text-[#EF9F27]">~₹18,000–24,000</span>
                                </div>
                            </div>

                            <div className="bg-[#254d0a] p-6 rounded-2xl text-center border border-[#EF9F27]/20">
                                <div className="text-sm text-gray-300 uppercase tracking-wider mb-2 font-bold">Estimated Payback Period</div>
                                <div className="font-serif text-4xl font-bold text-white">Just 1 Season</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 10. Target Market Section */}
            <section className="py-24 bg-[#F9F8F4]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="font-serif text-4xl md:text-5xl font-bold text-[#173404] mb-6">Who is FarmTech for?</h2>

                        <div className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto">
                            {[
                                "Small & Medium Farmers", "Farmer Producer Organizations (FPOs)",
                                "Spice Processors", "Fruit Processing Units",
                                "Export-Oriented Farmers", "Rural NGOs"
                            ].map((tag, i) => (
                                <span key={i} className="bg-white border border-[#173404]/20 text-[#173404] px-4 py-2 rounded-full font-medium shadow-sm">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="bg-white p-8 rounded-2xl text-center shadow-sm border border-gray-100">
                            <div className="text-5xl font-bold text-[#EF9F27] font-serif mb-2">#1</div>
                            <p className="text-gray-700 font-medium">UP's share in India's mango production</p>
                        </div>
                        <div className="bg-white p-8 rounded-2xl text-center shadow-sm border border-gray-100">
                            <div className="text-5xl font-bold text-[#EF9F27] font-serif mb-2">2.3 Cr+</div>
                            <p className="text-gray-700 font-medium">Farmers residing in Uttar Pradesh</p>
                        </div>
                        <div className="bg-white p-8 rounded-2xl text-center shadow-sm border border-gray-100">
                            <div className="text-5xl font-bold text-[#EF9F27] font-serif mb-2">Rapid</div>
                            <p className="text-gray-700 font-medium">Growth in spice/crop drying market</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* 11. CTA Section */}
            <section className="py-24 bg-[#173404] text-center relative overflow-hidden">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-full bg-[#EF9F27] opacity-10 blur-[120px] rounded-full pointer-events-none"></div>
                <div className="max-w-4xl mx-auto px-4 relative z-10">
                    <h2 className="font-serif text-5xl font-bold text-[#F9F8F4] mb-6">Interested in FarmTech?</h2>
                    <p className="text-xl text-gray-300 mb-10">
                        Whether you're a farmer, cooperative, investor, or partner — we'd love to connect as we develop the future of agricultural drying.
                    </p>
                    <button onClick={() => scrollToSection('contact')} className="bg-[#EF9F27] text-[#173404] px-10 py-5 rounded-full font-bold text-xl hover:bg-yellow-400 transition-all shadow-xl hover:shadow-2xl transform hover:-translate-y-1 inline-flex items-center">
                        Get in Touch
                    </button>
                </div>
            </section>

            {/* 12. Contact / Footer Section */}
            <section id="contact" className="bg-white pt-24 pb-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-2 gap-16 mb-20">
                        {/* Contact Form */}
                        <div>
                            <h2 className="font-serif text-4xl font-bold text-[#173404] mb-6">Let's talk growth.</h2>
                            <p className="text-gray-600 mb-8">Fill out the form below to register your interest, inquire about partnerships, or request more information about our upcoming launch.</p>

                            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Name / Organization</label>
                                    <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#EF9F27] focus:border-transparent transition-shadow" placeholder="e.g. Kisan FPO" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Phone or Email</label>
                                    <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#EF9F27] focus:border-transparent transition-shadow" placeholder="How can we reach you?" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                                    <textarea rows="4" className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#EF9F27] focus:border-transparent transition-shadow" placeholder="I am interested in..."></textarea>
                                </div>
                                <button type="submit" className="w-full bg-[#173404] text-white font-bold py-4 rounded-xl hover:bg-[#254d0a] transition-colors shadow-md">
                                    Submit Inquiry
                                </button>
                            </form>
                        </div>

                        {/* Contact Info */}
                        <div className="bg-[#F9F8F4] p-10 rounded-3xl border border-gray-200 flex flex-col justify-center">
                            <div className="space-y-8">
                                <div className="flex items-start">
                                    <div className="bg-[#EF9F27]/20 p-3 rounded-full mr-4 text-[#173404]">
                                        <MapPin className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-gray-900 mb-1">Proposed HQ</h4>
                                        <p className="text-gray-600">Lucknow, Uttar Pradesh, India</p>
                                    </div>
                                </div>
                                <div className="flex items-start">
                                    <div className="bg-[#EF9F27]/20 p-3 rounded-full mr-4 text-[#173404]">
                                        <Mail className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-gray-900 mb-1">Email</h4>
                                        <p className="text-gray-600">hello@farmtech-up.in</p>
                                    </div>
                                </div>
                                <div className="flex items-start">
                                    <div className="bg-[#EF9F27]/20 p-3 rounded-full mr-4 text-[#173404]">
                                        <Phone className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-gray-900 mb-1">Phone</h4>
                                        <p className="text-gray-600">+91 (Under Setup)</p>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-12 p-6 bg-white rounded-2xl border border-[#EF9F27]/30 text-center">
                                <p className="text-sm text-gray-500 font-medium italic">
                                    * Note: FarmTech is currently in the pre-launch phase. Product specifications, pricing, and availability are subject to final testing.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
                        <div className="flex items-center mb-4 md:mb-0">
                            <Leaf className="text-[#173404] w-4 h-4 mr-2" />
                            <span className="font-serif font-bold text-[#173404] text-lg mr-2">FarmTech</span>
                            <span>— Dry Smarter, Sell Better</span>
                        </div>
                        <div>
                            &copy; 2026 FarmTech. All rights reserved.
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default App;