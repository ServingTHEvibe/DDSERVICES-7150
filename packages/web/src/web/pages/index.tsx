import { useEffect, useRef, useState } from "react";
import {
  MapPin, Clock, Shield, Droplets, Star, ChevronRight,
  Phone, Mail, Instagram, Facebook, Menu, X, Check, Zap, Sparkles,
} from "lucide-react";

// ─── Hook: Fade In on Scroll ──────────────────────────────────────────────────
function useFadeIn(threshold = 0.12) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return { ref, visible };
}

// ─── Nav ──────────────────────────────────────────────────────────────────────
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  const go = (id: string) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  const links = ["Services", "Gallery", "Pricing", "Contact"];

  return (
    <nav className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
      scrolled ? "bg-black/90 backdrop-blur-xl border-b border-blue/10 shadow-xl" : "bg-transparent"
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3 group">
          <img
            src="/logo.jpg"
            alt="Driveway Diamond Detailing"
            className="h-10 w-10 rounded-full object-cover ring-1 ring-blue/30 group-hover:ring-blue/60 transition-all"
          />
          <span className="hidden sm:block font-bebas text-lg tracking-widest text-white leading-none">
            DRIVEWAY <span className="text-blue-light">DIAMOND</span>
            <span className="block text-xs font-sans font-normal text-silver/60 tracking-[0.2em] uppercase mt-0.5">Detailing</span>
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map(l => (
            <button key={l} onClick={() => go(l)}
              className="text-sm text-neutral-400 hover:text-blue-light transition-colors tracking-wide uppercase">
              {l}
            </button>
          ))}
          <button onClick={() => go("Contact")} className="btn-blue text-sm px-5 py-2 rounded-full">
            BOOK NOW
          </button>
        </div>

        {/* Mobile toggle */}
        <button className="md:hidden text-white" onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-black/95 backdrop-blur-xl border-t border-blue/10 px-6 py-6 flex flex-col gap-5">
          {links.map(l => (
            <button key={l} onClick={() => go(l)}
              className="text-left text-lg font-semibold text-white hover:text-blue-light transition-colors">{l}</button>
          ))}
          <button onClick={() => go("Contact")} className="btn-blue px-6 py-3 rounded-full text-base w-full mt-2">
            BOOK NOW
          </button>
        </div>
      )}
    </nav>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
function Hero() {
  const toContact = () => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  const toServices = () => document.getElementById("services")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-hero-gradient">
      {/* Animated background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[700px] h-[500px] rounded-full bg-blue/5 blur-[140px] animate-pulse-slow" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[400px] rounded-full bg-blue/8 blur-[100px] animate-pulse-slow delay-700" />
        {/* Grid */}
        <div className="absolute inset-0 opacity-[0.04]" style={{
          backgroundImage: "linear-gradient(rgba(43,143,212,0.25) 1px, transparent 1px), linear-gradient(90deg, rgba(43,143,212,0.25) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-24 pb-16 grid md:grid-cols-2 gap-12 items-center w-full">
        {/* Left */}
        <div className="flex flex-col gap-6 animate-fade-up">
          <div className="inline-flex items-center gap-2 bg-blue/10 border border-blue/30 text-blue-light text-xs font-semibold px-4 py-2 rounded-full w-fit tracking-widest uppercase">
            <MapPin size={12} />
            Des Moines &amp; Urbandale, Iowa
          </div>

          <h1 className="font-bebas text-6xl sm:text-7xl lg:text-8xl leading-none tracking-wider text-white">
            YOUR CAR.
            <br />
            <span className="text-shimmer">DIAMOND</span>
            <br />
            CLEAN.
          </h1>

          <p className="text-neutral-400 text-lg max-w-md leading-relaxed">
            Premium mobile auto detailing brought straight to your driveway. We come to you — so your car looks showroom-perfect without leaving home.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mt-2">
            <button onClick={toContact}
              className="btn-blue text-base px-8 py-4 rounded-full font-bold tracking-widest flex items-center gap-2 group shadow-blue-glow">
              BOOK NOW
              <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button onClick={toServices}
              className="border border-white/20 text-white text-base px-8 py-4 rounded-full font-semibold hover:border-blue/50 hover:text-blue-light transition-all duration-300">
              See Services
            </button>
          </div>

          {/* Stats */}
          <div className="flex gap-8 mt-4 border-t border-white/10 pt-6">
            {[
              { val: "500+", label: "Cars Detailed" },
              { val: "5★", label: "Avg Rating" },
              { val: "100%", label: "Mobile Service" },
            ].map(({ val, label }) => (
              <div key={label}>
                <div className="text-2xl font-black text-blue-light">{val}</div>
                <div className="text-xs text-neutral-500 uppercase tracking-wider mt-0.5">{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right — logo hero */}
        <div className="relative flex items-center justify-center animate-fade-up-delay">
          <div className="absolute w-[420px] h-[420px] rounded-full border border-blue/15 animate-spin-slow" />
          <div className="absolute w-[320px] h-[320px] rounded-full bg-blue/6 blur-3xl animate-pulse-slow" />

          <div className="relative z-10 w-full max-w-md">
            <div className="rounded-2xl overflow-hidden shadow-2xl shadow-black/80 border border-blue/20 hover:border-blue/40 transition-all duration-700 hover:scale-[1.02] group">
              <img
                src="/logo.jpg"
                alt="Driveway Diamond Detailing"
                className="w-full object-cover"
              />
              {/* Blue scan line effect */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue/5 to-blue/10 pointer-events-none rounded-2xl" />
            </div>

            {/* Badges */}
            <div className="absolute -bottom-4 -left-4 bg-blue text-white px-4 py-2 rounded-xl font-bold text-sm shadow-lg shadow-blue/30">
              ✦ Mobile Service
            </div>
            <div className="absolute -top-4 -right-4 bg-black border border-blue/30 text-blue-light px-4 py-2 rounded-xl font-semibold text-sm backdrop-blur-sm">
              Des Moines, IA
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 flex flex-col items-center gap-2 text-neutral-600 animate-bounce-slow">
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-neutral-600 to-transparent" />
      </div>
    </section>
  );
}

// ─── Social Proof ─────────────────────────────────────────────────────────────
function SocialProof() {
  const { ref, visible } = useFadeIn();
  const brands = [
    { name: "BMW", icon: "🏎" }, { name: "Mercedes-Benz", icon: "⭐" },
    { name: "Tesla", icon: "⚡" }, { name: "Audi", icon: "🔵" },
    { name: "Porsche", icon: "🏁" }, { name: "Cadillac", icon: "💎" },
  ];
  return (
    <section className="py-14 border-y border-white/5 bg-surface">
      <div ref={ref} className={`max-w-7xl mx-auto px-6 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
        <p className="text-center text-neutral-500 text-xs uppercase tracking-[0.3em] mb-8 font-semibold">
          Trusted by owners of
        </p>
        <div className="flex flex-wrap justify-center items-center gap-5 sm:gap-8">
          {brands.map(({ name, icon }) => (
            <div key={name} className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/8 bg-white/4 hover:border-blue/30 hover:bg-blue/5 transition-all duration-300 group">
              <span className="text-xl">{icon}</span>
              <span className="text-neutral-400 group-hover:text-blue-light text-sm font-semibold tracking-wide transition-colors">{name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Features ─────────────────────────────────────────────────────────────────
function Features() {
  const { ref, visible } = useFadeIn();
  const features = [
    { icon: <MapPin className="text-blue-light" size={28} />, title: "We Come to You", desc: "Schedule a detail and we pull up to your home, office, or anywhere in Des Moines. Zero effort on your end." },
    { icon: <Sparkles className="text-blue-light" size={28} />, title: "Showroom Finish", desc: "Paint correction, ceramic coating, and hand-polished brilliance — every job leaves your car looking like it just rolled off the lot." },
    { icon: <Shield className="text-blue-light" size={28} />, title: "Paint Protection", desc: "Long-lasting ceramic and wax treatments that shield your finish from UV damage, road debris, and environmental contaminants." },
    { icon: <Droplets className="text-blue-light" size={28} />, title: "Spotless Interior", desc: "Deep cleaning of seats, carpets, dashboard, and trim. We eliminate odors, stains, and allergens down to the last fiber." },
    { icon: <Clock className="text-blue-light" size={28} />, title: "Flexible Scheduling", desc: "Book same-day or plan ahead. Morning, afternoon, or weekend — we work around your life, not the other way around." },
    { icon: <Star className="text-blue-light" size={28} />, title: "Premium Products Only", desc: "We use professional-grade car care products — no shortcuts, no cheap chemicals. Your investment is protected." },
  ];

  return (
    <section id="services" className="py-24 bg-black relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-[300px] h-[300px] rounded-full bg-blue/4 blur-[80px] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6">
        <div ref={ref} className={`text-center mb-16 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
          <span className="text-blue-light text-xs font-semibold tracking-[0.3em] uppercase">Why Choose Us</span>
          <h2 className="font-bebas text-5xl sm:text-6xl text-white mt-3 tracking-wide">THE DIAMOND DIFFERENCE</h2>
          <p className="text-neutral-500 mt-4 text-lg max-w-xl mx-auto">
            We don't just clean cars. We restore them to their best — and we do it at your door.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map(({ icon, title, desc }, i) => (
            <FeatureCard key={title} icon={icon} title={title} desc={desc} delay={i * 80} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FeatureCard({ icon, title, desc, delay }: { icon: React.ReactNode; title: string; desc: string; delay: number }) {
  const { ref, visible } = useFadeIn();
  return (
    <div ref={ref} style={{ transitionDelay: `${delay}ms` }}
      className={`group relative p-7 rounded-2xl border border-white/8 bg-surface hover:border-blue/30 hover:bg-surface-2 transition-all duration-500 cursor-default ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
      <div className="w-12 h-12 rounded-xl bg-blue/10 flex items-center justify-center mb-5 group-hover:bg-blue/20 transition-colors">
        {icon}
      </div>
      <h3 className="text-white font-bold text-lg mb-2">{title}</h3>
      <p className="text-neutral-500 text-sm leading-relaxed">{desc}</p>
      <div className="absolute top-0 right-0 w-16 h-16 overflow-hidden rounded-tr-2xl">
        <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-blue/20 rounded-tr-2xl group-hover:border-blue/50 transition-colors" />
      </div>
    </div>
  );
}

// ─── Gallery ──────────────────────────────────────────────────────────────────
function Gallery() {
  const { ref, visible } = useFadeIn();
  const [lightbox, setLightbox] = useState<number | null>(null);

  // Real photos from FB — filter out logos (last 2 in the list)
  const photos = [
    { src: "/gallery/gallery1.jpg", label: "Interior Detail" },
    { src: "/gallery/gallery2.jpg", label: "Steering & Console" },
    { src: "/gallery/gallery3.jpg", label: "Dashboard Refresh" },
    { src: "/gallery/gallery4.jpg", label: "Deep Seat Clean" },
    { src: "/gallery/gallery5.jpg", label: "Exterior Wash" },
    { src: "/gallery/gallery6.jpg", label: "Full Detail" },
    { src: "/gallery/gallery7.jpg", label: "Interior Restore" },
    { src: "/gallery/gallery8.jpg", label: "Exterior Shine" },
    { src: "/gallery/gallery9.jpg", label: "Engine Bay" },
  ];

  return (
    <section id="gallery" className="py-24 bg-surface relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-blue/4 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <div ref={ref} className={`text-center mb-14 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
          <span className="text-blue-light text-xs font-semibold tracking-[0.3em] uppercase">Our Work</span>
          <h2 className="font-bebas text-5xl sm:text-6xl text-white mt-3 tracking-wide">REAL RESULTS</h2>
          <p className="text-neutral-500 mt-4 text-lg max-w-xl mx-auto">
            Every detail tells the story. Here's what we've done for our Des Moines customers.
          </p>
        </div>

        {/* Masonry-style grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {photos.map(({ src, label }, i) => (
            <GalleryThumb key={src} src={src} label={label} index={i} delay={i * 60} onClick={() => setLightbox(i)} />
          ))}

          {/* Facebook CTA tile */}
          <a href="https://www.facebook.com/profile.php?id=61578012875172" target="_blank" rel="noreferrer"
            className="relative rounded-2xl overflow-hidden border border-blue/20 bg-surface-2 flex flex-col items-center justify-center gap-3 p-6 hover:border-blue/50 hover:bg-blue/5 transition-all duration-300 group min-h-[140px]">
            <Facebook size={28} className="text-blue-light group-hover:scale-110 transition-transform" />
            <span className="text-white font-semibold text-sm text-center">See More on Facebook</span>
            <ChevronRight size={14} className="text-blue-light" />
          </a>
        </div>
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4" onClick={() => setLightbox(null)}>
          <button className="absolute top-4 right-4 text-white/60 hover:text-white" onClick={() => setLightbox(null)}>
            <X size={28} />
          </button>
          <button className="absolute left-4 top-1/2 -translate-y-1/2 text-white/60 hover:text-white p-2"
            onClick={(e) => { e.stopPropagation(); setLightbox(l => l !== null ? Math.max(0, l - 1) : null); }}>
            <ChevronRight size={32} className="rotate-180" />
          </button>
          <img src={photos[lightbox].src} alt={photos[lightbox].label}
            className="max-h-[85vh] max-w-[90vw] object-contain rounded-xl shadow-2xl"
            onClick={e => e.stopPropagation()} />
          <button className="absolute right-4 top-1/2 -translate-y-1/2 text-white/60 hover:text-white p-2"
            onClick={(e) => { e.stopPropagation(); setLightbox(l => l !== null ? Math.min(photos.length - 1, l + 1) : null); }}>
            <ChevronRight size={32} />
          </button>
          <div className="absolute bottom-4 text-silver/60 text-sm">{photos[lightbox].label}</div>
        </div>
      )}
    </section>
  );
}

function GalleryThumb({ src, label, delay, onClick }: { src: string; label: string; delay: number; onClick: () => void }) {
  const { ref, visible } = useFadeIn();
  return (
    <div ref={ref} style={{ transitionDelay: `${delay}ms` }}
      onClick={onClick}
      className={`relative rounded-2xl overflow-hidden border border-white/8 cursor-pointer group transition-all duration-500 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
      <img src={src} alt={label} className="w-full h-40 sm:h-44 object-cover group-hover:scale-105 transition-transform duration-500" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3">
        <span className="text-white text-xs font-semibold">{label}</span>
      </div>
      <div className="absolute inset-0 border-2 border-blue/0 group-hover:border-blue/40 rounded-2xl transition-all duration-300" />
    </div>
  );
}

// ─── Stats Banner ─────────────────────────────────────────────────────────────
function StatsBanner() {
  const { ref, visible } = useFadeIn();
  return (
    <section className="py-14 bg-blue relative overflow-hidden">
      <div className="absolute inset-0 opacity-10" style={{
        backgroundImage: "repeating-linear-gradient(45deg,#000 0,#000 1px,transparent 0,transparent 50%)",
        backgroundSize: "20px 20px",
      }} />
      <div ref={ref} className={`relative max-w-7xl mx-auto px-6 grid grid-cols-2 sm:grid-cols-4 gap-8 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
        {[
          { val: "500+", label: "Vehicles Detailed" },
          { val: "2+", label: "Years in Business" },
          { val: "100%", label: "Mobile Service" },
          { val: "5★", label: "Customer Satisfaction" },
        ].map(({ val, label }) => (
          <div key={label} className="text-center">
            <div className="text-4xl sm:text-5xl font-black text-white">{val}</div>
            <div className="text-white/70 text-sm font-semibold mt-1 uppercase tracking-wide">{label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── Pricing ──────────────────────────────────────────────────────────────────
function Pricing() {
  const { ref, visible } = useFadeIn();
  const toContact = () => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });

  const plans = [
    {
      name: "Essential", price: "$99", period: "per detail",
      desc: "Perfect for regular maintenance",
      features: ["Exterior hand wash & dry", "Wheel & tire cleaning", "Window cleaning (exterior)", "Interior vacuum", "Dashboard wipe-down", "Air freshener"],
      cta: "Book Essential", highlight: false,
    },
    {
      name: "Diamond", price: "$199", period: "per detail",
      desc: "Our most popular — full transformation",
      features: ["Everything in Essential", "Clay bar treatment", "Machine polish & paint enhancement", "Ceramic spray sealant", "Interior deep clean & shampoo", "Leather conditioning", "Engine bay cleaning"],
      cta: "BOOK NOW", highlight: true,
    },
    {
      name: "Elite", price: "$349", period: "per detail",
      desc: "White-glove treatment for luxury vehicles",
      features: ["Everything in Diamond", "Multi-stage paint correction", "Pro-grade ceramic coating", "Ozone odor elimination", "Headlight restoration", "Paint sealant 12-month warranty", "Complimentary follow-up wash"],
      cta: "Book Elite", highlight: false,
    },
  ];

  return (
    <section id="pricing" className="py-24 bg-surface relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-blue/3 blur-[100px] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6">
        <div ref={ref} className={`text-center mb-16 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
          <span className="text-blue-light text-xs font-semibold tracking-[0.3em] uppercase">Pricing</span>
          <h2 className="font-bebas text-5xl sm:text-6xl text-white mt-3 tracking-wide">PICK YOUR PACKAGE</h2>
          <p className="text-neutral-500 mt-4 text-lg max-w-xl mx-auto">
            Transparent pricing. No surprises. Every package includes on-location service at your address.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-6 items-stretch">
          {plans.map(({ name, price, period, desc, features, cta, highlight }, i) => (
            <PricingCard key={name} name={name} price={price} period={period} desc={desc}
              features={features} cta={cta} highlight={highlight} delay={i * 100} onBook={toContact} />
          ))}
        </div>
      </div>
    </section>
  );
}

function PricingCard({ name, price, period, desc, features, cta, highlight, delay, onBook }:
  { name: string; price: string; period: string; desc: string; features: string[]; cta: string; highlight: boolean; delay: number; onBook: () => void }) {
  const { ref, visible } = useFadeIn();
  return (
    <div ref={ref} style={{ transitionDelay: `${delay}ms` }}
      className={`relative flex flex-col rounded-2xl p-7 border transition-all duration-500 hover:-translate-y-1 ${
        highlight ? "bg-blue/5 border-blue/40 shadow-xl shadow-blue/10" : "bg-surface-2 border-white/8 hover:border-blue/20"
      } ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
      {highlight && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-blue text-white text-xs font-black px-4 py-1 rounded-full tracking-widest uppercase shadow-lg shadow-blue/30">
          Best Value
        </div>
      )}
      <div className="mb-6">
        <div className={`text-sm font-bold tracking-widest uppercase mb-1 ${highlight ? "text-blue-light" : "text-neutral-500"}`}>{name}</div>
        <div className="flex items-end gap-2">
          <span className="text-5xl font-black text-white">{price}</span>
          <span className="text-neutral-500 text-sm pb-2">{period}</span>
        </div>
        <p className="text-neutral-500 text-sm mt-2">{desc}</p>
      </div>
      <ul className="flex flex-col gap-3 mb-8 flex-1">
        {features.map(f => (
          <li key={f} className="flex items-start gap-3 text-sm text-neutral-300">
            <Check size={16} className="text-blue-light mt-0.5 shrink-0" />{f}
          </li>
        ))}
      </ul>
      <button onClick={onBook}
        className={`w-full py-3.5 rounded-xl font-bold tracking-widest text-sm transition-all duration-300 ${
          highlight ? "btn-blue shadow-blue-glow" : "border border-white/15 text-white hover:border-blue/40 hover:text-blue-light"
        }`}>
        {cta}
      </button>
    </div>
  );
}

// ─── CTA Banner ───────────────────────────────────────────────────────────────
function CTABanner() {
  const { ref, visible } = useFadeIn();
  return (
    <section className="py-24 bg-black relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 opacity-[0.04]" style={{
          backgroundImage: "linear-gradient(rgba(43,143,212,0.3) 1px,transparent 1px),linear-gradient(90deg,rgba(43,143,212,0.3) 1px,transparent 1px)",
          backgroundSize: "60px 60px",
        }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[200px] bg-blue/8 blur-[80px] rounded-full" />
      </div>
      <div ref={ref} className={`relative max-w-3xl mx-auto px-6 text-center transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
        <Zap size={40} className="text-blue-light mx-auto mb-4" />
        <h2 className="font-bebas text-5xl sm:text-6xl text-white tracking-wide mb-4">READY FOR A DIAMOND CLEAN?</h2>
        <p className="text-neutral-500 text-lg mb-8">
          Book today — we'll come to you anywhere in Des Moines and Urbandale. Same-day slots available.
        </p>
        <button onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
          className="btn-blue text-lg px-10 py-4 rounded-full font-black tracking-widest flex items-center gap-3 mx-auto group shadow-blue-glow">
          BOOK NOW
          <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </section>
  );
}

// ─── Contact ──────────────────────────────────────────────────────────────────
function Contact() {
  const { ref, visible } = useFadeIn();
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setSubmitted(true); }, 1200);
  };

  return (
    <section id="contact" className="py-24 bg-surface relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-blue/4 blur-[100px] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        {/* Info */}
        <div ref={ref} className={`transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
          <span className="text-blue-light text-xs font-semibold tracking-[0.3em] uppercase">Get in Touch</span>
          <h2 className="font-bebas text-5xl sm:text-6xl text-white mt-3 tracking-wide mb-6">BOOK YOUR DETAIL</h2>
          <p className="text-neutral-500 text-lg mb-8">
            Tell us about your vehicle and we'll confirm a time that works for you. Fast response guaranteed.
          </p>
          <div className="flex flex-col gap-5">
            {[
              { icon: <Phone size={18} className="text-blue-light" />, title: "Call or Text", val: "(515) 555-0199" },
              { icon: <Mail size={18} className="text-blue-light" />, title: "Email Us", val: "book@drivewaydiamond.com" },
              { icon: <MapPin size={18} className="text-blue-light" />, title: "Service Area", val: "Des Moines & Urbandale, Iowa" },
            ].map(({ icon, title, val }) => (
              <div key={title} className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-blue/10 flex items-center justify-center shrink-0">{icon}</div>
                <div>
                  <div className="text-white font-semibold">{title}</div>
                  <div className="text-neutral-500 text-sm">{val}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Form */}
        <div className="bg-surface-2 rounded-2xl border border-white/8 p-8 hover:border-blue/20 transition-colors">
          {submitted ? (
            <div className="text-center py-10">
              <div className="w-16 h-16 rounded-full bg-blue/10 border border-blue/30 flex items-center justify-center mx-auto mb-5">
                <Check size={30} className="text-blue-light" />
              </div>
              <h3 className="text-white text-2xl font-bold mb-2">Request Received!</h3>
              <p className="text-neutral-500">We'll reach out within a few hours to confirm your booking. We can't wait to make your car shine.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-2">
                  <label className="text-xs text-neutral-500 uppercase tracking-wider font-semibold">Full Name *</label>
                  <input type="text" required placeholder="John Smith" value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })} className="input-field" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs text-neutral-500 uppercase tracking-wider font-semibold">Phone Number</label>
                  <input type="tel" placeholder="(515) 555-0100" value={form.phone}
                    onChange={e => setForm({ ...form, phone: e.target.value })} className="input-field" />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs text-neutral-500 uppercase tracking-wider font-semibold">Email Address *</label>
                <input type="email" required placeholder="john@example.com" value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })} className="input-field" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs text-neutral-500 uppercase tracking-wider font-semibold">Message / Vehicle Info *</label>
                <textarea required rows={4}
                  placeholder="Tell us about your vehicle — year, make, model, and what service you're interested in..."
                  value={form.message} onChange={e => setForm({ ...form, message: e.target.value })}
                  className="input-field resize-none" />
              </div>
              <button type="submit" disabled={loading}
                className="btn-blue py-4 rounded-xl font-black tracking-widest text-sm mt-1 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2">
                {loading ? (
                  <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />SENDING...</>
                ) : "BOOK NOW"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  const year = new Date().getFullYear();
  const navCols = [
    { title: "Services", links: ["Essential Detail", "Diamond Detail", "Elite Detail", "Ceramic Coating", "Paint Correction"] },
    { title: "Company", links: ["About Us", "Book Now", "Pricing", "Gallery", "Contact"] },
    { title: "Service Area", links: ["Des Moines, IA", "Urbandale, IA", "West Des Moines", "Ankeny", "Clive"] },
  ];

  return (
    <footer className="bg-black border-t border-white/8 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src="/logo.jpg" alt="Logo" className="h-10 w-10 rounded-full object-cover ring-1 ring-blue/30" />
              <span className="font-bebas text-lg tracking-widest text-white leading-none">
                DRIVEWAY <span className="text-blue-light">DIAMOND</span>
                <span className="block text-xs font-sans font-normal text-silver/50 tracking-[0.2em] uppercase mt-0.5">Detailing</span>
              </span>
            </div>
            <p className="text-neutral-600 text-sm leading-relaxed mb-5">
              Premium mobile auto detailing in Des Moines &amp; Urbandale, Iowa. We bring the detail shop to your driveway.
            </p>
            <div className="flex gap-3">
              <a href="https://www.facebook.com/profile.php?id=61578012875172" target="_blank" rel="noreferrer"
                className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-neutral-500 hover:border-blue/40 hover:text-blue-light transition-all" aria-label="Facebook">
                <Facebook size={16} />
              </a>
              <a href="#" className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-neutral-500 hover:border-blue/40 hover:text-blue-light transition-all" aria-label="Instagram">
                <Instagram size={16} />
              </a>
              <a href="#" className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-neutral-500 hover:border-blue/40 hover:text-blue-light transition-all" aria-label="Phone">
                <Phone size={16} />
              </a>
            </div>
          </div>

          {navCols.map(({ title, links }) => (
            <div key={title}>
              <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-4">{title}</h4>
              <ul className="flex flex-col gap-2.5">
                {links.map(l => (
                  <li key={l}><a href="#" className="text-neutral-600 text-sm hover:text-blue-light transition-colors">{l}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/8 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-neutral-700 text-xs">© {year} Driveway Diamond Detailing. All rights reserved.</p>
          <div className="flex gap-5 text-xs text-neutral-700">
            <a href="#" className="hover:text-blue-light transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-blue-light transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function IndexPage() {
  return (
    <div className="bg-black text-white min-h-screen">
      <Nav />
      <Hero />
      <SocialProof />
      <Features />
      <Gallery />
      <StatsBanner />
      <Pricing />
      <CTABanner />
      <Contact />
      <Footer />
    </div>
  );
}
