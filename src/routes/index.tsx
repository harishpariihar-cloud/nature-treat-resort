import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  BedDouble,
  Car,
  Check,
  ChevronLeft,
  ChevronRight,
  CircleParking,
  Coffee,
  Compass,
  Flame,
  Heart,
  Home,
  Leaf,
  Menu,
  MessageCircle,
  Mountain,
  PawPrint,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  Tent,
  Utensils,
  Wifi,
  X,
} from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";

import image from "../assets/image.png";
import image2 from "../assets/image-2.png";
import image3 from "../assets/image-3.png";
import image4 from "../assets/image-4.png";
import image5 from "../assets/image-5.png";
import image6 from "../assets/image-6.png";
import image7 from "../assets/image-7.png";

export const Route = createFileRoute("/")({ component: Index });

const navItems = [
  ["About", "about"],
  ["Stay", "accommodation"],
  ["Experiences", "experiences"],
  ["Gallery", "gallery"],
  ["Location", "location"],
] as const;

const heroImages = [image4, image, image5, image6] as const;

function Index() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [heroSlide, setHeroSlide] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [formMessage, setFormMessage] = useState<"success" | "error" | null>(null);
  const [formError, setFormError] = useState("");
  const [minDate, setMinDate] = useState("");
  const [revealed, setRevealed] = useState<Set<string>>(new Set());
  const revealRefs = useRef<Record<string, HTMLElement | null>>({});

  useEffect(() => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");
    setMinDate(`${year}-${month}-${day}`);

    const onScroll = () => setIsScrolled(window.scrollY > 48);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setHeroSlide((current) => (current + 1) % heroImages.length);
    }, 5600);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const key = entry.target.getAttribute("data-reveal");
            if (key) setRevealed((current) => new Set(current).add(key));
          }
        });
      },
      { threshold: 0.12 },
    );
    Object.values(revealRefs.current).forEach((element) => {
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (event.key === "Escape") setLightboxIndex(null);
      if (event.key === "ArrowRight") setLightboxIndex((current) => (current === null ? 0 : (current + 1) % 7));
      if (event.key === "ArrowLeft") setLightboxIndex((current) => (current === null ? 0 : (current + 6) % 7));
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex]);

  const reveal = (key: string) => ({
    ref: (element: HTMLElement | null) => {
      revealRefs.current[key] = element;
    },
    "data-reveal": key,
    "data-visible": revealed.has(key) ? "true" : "false",
  });

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileOpen(false);
  };

  const handleEnquiry = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormMessage(null);
    setFormError("");
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const checkIn = String(data.get("checkIn") ?? "");
    const checkOut = String(data.get("checkOut") ?? "");
    const adults = String(data.get("adults") ?? "");
    const children = String(data.get("children") ?? "");
    const preference = String(data.get("preference") ?? "");
    const message = String(data.get("message") ?? "").trim();

    if (!name || !phone || !checkIn || !checkOut || !adults || !preference) {
      setFormError("Please complete all required fields before sending your enquiry.");
      setFormMessage("error");
      return;
    }
    if (!/^[+]?[(]?[0-9\s-]{10,15}[)]?$/.test(phone)) {
      setFormError("Please enter a valid mobile number.");
      setFormMessage("error");
      return;
    }
    if (checkIn < minDate || checkOut <= checkIn) {
      setFormError("Please choose valid dates. Check-out must be after check-in.");
      setFormMessage("error");
      return;
    }

    const whatsappMessage = [
      "Hello Nature Treat Resort, I would like to enquire about a stay.",
      `Name: ${name}`,
      `Mobile: ${phone}`,
      `Check-in: ${checkIn}`,
      `Check-out: ${checkOut}`,
      `Adults: ${adults}`,
      `Children: ${children || "0"}`,
      `Accommodation preference: ${preference}`,
      `Additional message: ${message || "None"}`,
    ].join("\n");
    window.open(`https://wa.me/919129300073?text=${encodeURIComponent(whatsappMessage)}`, "_blank", "noopener,noreferrer");
    setFormMessage("success");
    form.reset();
  };

  return (
    <main className="site-shell">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": ["Hotel", "LocalBusiness"],
        name: "Nature Treat Resort",
        alternateName: "नेचर ट्रीट रिसॉर्ट",
        description: "A peaceful hillside resort near Sadhupul, Chail, Himachal Pradesh.",
        telephone: "+91 91293 00073",
        url: "http://www.naturetreatresort.com/",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Village Dochi, Post Office Sadhupull, Tehsil Kandaghat",
          addressLocality: "Chail",
          addressRegion: "Himachal Pradesh",
          postalCode: "173215",
          addressCountry: "IN",
        },
        aggregateRating: { "@type": "AggregateRating", ratingValue: "4.7", reviewCount: "472" },
        priceRange: "₹₹",
      }) }} />
      <header className={`site-nav ${isScrolled ? "site-nav--scrolled" : ""}`}>
        <button className="brand-mark" onClick={() => scrollTo("home")} aria-label="Nature Treat Resort home">
          <span className="brand-symbol"><Mountain size={20} strokeWidth={1.5} /></span>
          <span><strong>Nature Treat</strong><small>RESORT · SADHUPUL</small></span>
        </button>
        <nav className={`desktop-links ${mobileOpen ? "desktop-links--open" : ""}`} aria-label="Main navigation">
          <button onClick={() => scrollTo("home")}>Home</button>
          {navItems.map(([label, id]) => <button key={id} onClick={() => scrollTo(id)}>{label}</button>)}
          <button className="nav-book" onClick={() => scrollTo("booking")}>Book your stay <ArrowRight size={15} /></button>
        </nav>
        <button className="menu-toggle" onClick={() => setMobileOpen((open) => !open)} aria-label={mobileOpen ? "Close menu" : "Open menu"} aria-expanded={mobileOpen}>
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>

      <section id="home" className="hero">
        <div className="hero-images" aria-hidden="true">
          {heroImages.map((heroImage, index) => <img key={heroImage} src={heroImage} className={`hero-image ${heroSlide === index ? "hero-image--active" : ""}`} alt="" />)}
        </div>
        <div className="hero-shade" />
        <div className="hero-content">
          <p className="eyebrow eyebrow--light"><span /> Nature Treat Resort · Sadhupul · Chail</p>
          <h1>Escape to the <em>beauty</em><br />of the mountains.</h1>
          <p className="hero-copy">A quiet hillside retreat surrounded by pine forests, warm wooden stays, and the unhurried beauty of Himachal Pradesh.</p>
          <div className="hero-actions">
            <button className="button button--gold" onClick={() => scrollTo("about")}>Explore the resort <ArrowRight size={16} /></button>
            <button className="button button--ghost" onClick={() => scrollTo("booking")}>Book your stay</button>
          </div>
          <div className="hero-bottomline">
            <div className="rating"><span className="stars"><Star size={13} fill="currentColor" /> <Star size={13} fill="currentColor" /> <Star size={13} fill="currentColor" /> <Star size={13} fill="currentColor" /> <Star size={13} fill="currentColor" /></span><strong>4.7 / 5</strong><span>· 472 Google reviews</span></div>
            <div className="slide-count"><span>0{heroSlide + 1}</span><i /><span>04</span></div>
          </div>
        </div>
        <button className="scroll-cue" onClick={() => scrollTo("about")} aria-label="Scroll to about section"><span>Scroll to discover</span><ArrowDown size={18} /></button>
      </section>

      <section id="about" className="section section--cream about-section">
        <div className="container about-grid" {...reveal("about") }>
          <div className="about-visual">
            <img className="about-main-image" src={image} alt="Nature Treat Resort wooden exterior surrounded by trees" loading="lazy" />
            <div className="about-stamp"><span>EST.</span><strong>NT</strong><span>HIMACHAL · 2026</span></div>
            <div className="about-caption"><span>01</span><i /><span>A place to slow down</span></div>
          </div>
          <div className="about-copy">
            <p className="eyebrow"><span /> A little escape</p>
            <h2>A beautiful stay<br /><em>in the hills.</em></h2>
            <p className="lead">Nestled among the peaceful hills near Sadhupul on the way to Chail, Nature Treat Resort offers a refreshing escape from everyday life.</p>
            <p>Surrounded by pine forests and natural beauty, the resort brings together cozy accommodation, beautiful outdoor spaces, and memorable mountain experiences — with the warmth of Himachal Pradesh at its heart.</p>
            <div className="feature-list"><span><Check size={15} /> Peaceful hillside location</span><span><Check size={15} /> Pine forest surroundings</span><span><Check size={15} /> Wooden rooms & tent stays</span><span><Check size={15} /> Family-friendly accommodation</span></div>
            <button className="text-link" onClick={() => scrollTo("accommodation")}>Discover your stay <ArrowRight size={17} /></button>
          </div>
        </div>
      </section>

      <section id="accommodation" className="section section--ivory stay-section">
        <div className="container">
          <div className="section-heading" {...reveal("stay-heading")}><div><p className="eyebrow"><span /> Stay your way</p><h2>Find your perfect<br /><em>mountain hideaway.</em></h2></div><p className="section-intro">From cozy wooden rooms to charming tent stays, discover accommodation designed for peaceful mountain moments.</p></div>
          <div className="stay-mosaic" {...reveal("stay-cards")}>
            <article className="stay-card stay-card--large"><div className="stay-image"><img src={image2} alt="Warm wooden room at Nature Treat Resort" loading="lazy" /><span className="stay-number">01</span></div><div className="stay-info"><div><p className="card-kicker">Warm & welcoming</p><h3>Wooden Room</h3><p>Warm timber interiors for a restful mountain stay.</p></div><button className="round-arrow" onClick={() => scrollTo("booking")} aria-label="Enquire about Wooden Room"><ArrowRight size={17} /></button></div></article>
            <article className="stay-card"><div className="stay-image"><img src={image4} alt="Classic tent accommodation in the resort grounds" loading="lazy" /><span className="stay-number">02</span></div><div className="stay-info"><div><p className="card-kicker">Outdoor-inspired</p><h3>Classic Tents</h3><p>Garden-view options and sit-out moments, where available.</p></div><button className="round-arrow" onClick={() => scrollTo("booking")} aria-label="Enquire about Classic Tents"><ArrowRight size={17} /></button></div></article>
            <article className="stay-card"><div className="stay-image"><img src={image7} alt="Comfortable wooden room with a sloped ceiling" loading="lazy" /><span className="stay-number">03</span></div><div className="stay-info"><div><p className="card-kicker">A little more room</p><h3>Deluxe Rooms</h3><p>Comfortable accommodation with a relaxed interior.</p></div><button className="round-arrow" onClick={() => scrollTo("booking")} aria-label="Enquire about Deluxe Rooms"><ArrowRight size={17} /></button></div></article>
            <article className="stay-card stay-card--wide"><div className="stay-image"><img src={image5} alt="Wooden sitting area with views into the trees" loading="lazy" /><span className="stay-number">04</span></div><div className="stay-info"><div><p className="card-kicker">Choose your comfort</p><h3>Super Deluxe · Premium · Family Suites</h3><p>Enhanced, premium, and family-friendly stay options to suit your escape.</p></div><button className="round-arrow" onClick={() => scrollTo("booking")} aria-label="Enquire about other rooms"><ArrowRight size={17} /></button></div></article>
          </div>
          <div className="price-note"><Sparkles size={18} /><span>Stay options starting from approximately <strong>₹1,516 per night</strong></span><small>Rates vary by room category, dates, booking platform, and availability. Contact the resort for the latest direct tariff.</small></div>
        </div>
      </section>

      <section className="nature-band">
        <div className="nature-backdrop"><img src={image4} alt="Resort buildings among the forest" loading="lazy" /><div /></div>
        <div className="container nature-content" {...reveal("nature")}><p className="eyebrow eyebrow--light"><span /> The setting</p><h2>Where nature becomes<br />your nearest <em>neighbour.</em></h2><p>Wake up to fresh mountain air, quiet pine forest surroundings, and evenings that invite you to stay a little longer outdoors.</p><button className="button button--ghost" onClick={() => scrollTo("experiences")}>See the experiences <ArrowRight size={16} /></button></div>
        <div className="nature-note"><Leaf size={17} /><span>Fresh air · forest light · slower days</span></div>
      </section>

      <section id="experiences" className="section section--cream experience-section">
        <div className="container"><div className="section-heading section-heading--center" {...reveal("experience-heading")}><p className="eyebrow"><span /> Make a memory</p><h2>Stay for the moments<br /><em>between the plans.</em></h2></div><div className="experience-grid" {...reveal("experience-grid")}>
          <article className="experience-card experience-card--feature"><img src={image6} alt="Illuminated resort path in the evening" loading="lazy" /><div className="experience-overlay"><Flame size={24} /><h3>Bonfire evenings</h3><p>Outdoor evenings around a bonfire, subject to availability and arrangements.</p></div></article>
          <article className="experience-card experience-card--plain"><Tent size={25} /><h3>Camping experience</h3><p>Discover the charm of an outdoor-inspired hillside stay.</p><span>02</span></article>
          <article className="experience-card experience-card--plain"><Utensils size={25} /><h3>Outdoor dining</h3><p>Relax in beautiful outdoor seating spaces.</p><span>03</span></article>
          <article className="experience-card experience-card--plain"><Heart size={25} /><h3>Family gatherings</h3><p>Outdoor lawn spaces for group gatherings and celebrations.</p><span>04</span></article>
          <article className="experience-card experience-card--plain"><Compass size={25} /><h3>Adventure activities</h3><p>Adventure experiences where offered and available.</p><span>05</span></article>
          <article className="experience-card experience-card--plain"><PawPrint size={25} /><h3>Pet-friendly stay</h3><p>Pets are reported as allowed. Please confirm the current policy before arrival.</p><span>06</span></article>
        </div></div>
      </section>

      <section className="section dining-section"><div className="container dining-grid" {...reveal("dining")}><div className="dining-copy"><p className="eyebrow eyebrow--light"><span /> At the resort</p><h2>Good food.<br />Beautiful views.<br /><em>Memorable moments.</em></h2><p>Enjoy a relaxing dining experience during your mountain getaway, with on-site restaurant facilities and room service.</p><div className="dining-points"><span><Utensils size={16} /> On-site restaurant</span><span><Coffee size={16} /> Room service</span><span><Leaf size={16} /> Outdoor seating</span></div></div><div className="dining-image"><img src={image3} alt="Nature Treat Resort on-site restaurant and dining frontage" loading="lazy" /><span>Simple food, shared slowly</span></div></div></section>

      <section className="section section--ivory amenities-section"><div className="container"><div className="section-heading" {...reveal("amenity-heading")}><div><p className="eyebrow"><span /> Thoughtful details</p><h2>Everything you need<br /><em>to settle in.</em></h2></div><p className="section-intro">Comfortable essentials, open-air spaces, and the little conveniences that make a hillside stay feel easy.</p></div><div className="amenity-grid" {...reveal("amenity-grid")}>
        <Amenity icon={<BedDouble />} label="Comfortable accommodation" /><Amenity icon={<Utensils />} label="On-site restaurant" /><Amenity icon={<MessageCircle />} label="Room service" /><Amenity icon={<Wifi />} label="Free Wi-Fi" /><Amenity icon={<CircleParking />} label="Free on-site parking" /><Amenity icon={<Leaf />} label="Outdoor lawns" /><Amenity icon={<Home />} label="Outdoor seating" /><Amenity icon={<Flame />} label="Bonfire arrangements" /><Amenity icon={<Tent />} label="Camping experiences" /><Amenity icon={<Heart />} label="Family group setups" /><Amenity icon={<PawPrint />} label="Pet-friendly property" />
      </div><p className="fine-print"><ShieldCheck size={15} /> Room heaters and mineral water may incur additional charges depending on the booking package. Please confirm facilities and charges directly with the resort.</p></div></section>

      <section className="section section--cream nearby-section"><div className="container"><div className="section-heading section-heading--center" {...reveal("nearby-heading")}><p className="eyebrow"><span /> Beyond the gate</p><h2>Discover the beauty<br /><em>around the resort.</em></h2></div><div className="nearby-grid" {...reveal("nearby-grid")}><Destination imageSrc={image6} title="Sadhupul" distance="Approx. 1–2.9 km" text="A scenic river crossing with a relaxed mountain atmosphere." /><Destination imageSrc={image4} title="Chail Wildlife Sanctuary" distance="Approx. 12.4 km" text="Discover the natural beauty and wildlife surroundings of Chail." /><Destination imageSrc={image} title="Chail Palace" distance="Approx. 15.4 km" text="Explore the heritage and architecture of this hill destination." /><Destination imageSrc={image5} title="Shimla" distance="Approx. 28–35 km" text="Discover shopping streets and the unmistakable mountain charm." /></div><p className="distance-note">Distances are approximate and depend on the selected route and road conditions.</p></div></section>

      <section className="review-section"><div className="container review-layout" {...reveal("reviews")}><div className="review-score"><p className="eyebrow eyebrow--light"><span /> A stay worth sharing</p><div className="score">4.7<span>/5</span></div><div className="review-stars"><Star fill="currentColor" /><Star fill="currentColor" /><Star fill="currentColor" /><Star fill="currentColor" /><Star fill="currentColor" /></div><p>472 Google Reviews</p><a className="text-link text-link--light" href="https://www.google.com/maps/search/?api=1&query=Nature+Treat+Resort+Sadhupul+Chail" target="_blank" rel="noreferrer">Read reviews on Google <ArrowRight size={17} /></a></div><div className="review-editorial"><div className="quote-mark">“</div><h2>Peaceful surroundings.<br /><em>Warm hospitality.</em></h2><p>Guests come for the pine-scented air, the cozy wooden stays, and the simple pleasure of having more time outdoors. Every stay is an invitation to slow down.</p><div className="review-line"><span /><small>Nature Treat Resort · Sadhupul</small></div></div></div></section>

      <section id="gallery" className="section section--ivory gallery-section"><div className="container"><div className="section-heading" {...reveal("gallery-heading")}><div><p className="eyebrow"><span /> A glimpse of here</p><h2>Take a look<br /><em>around.</em></h2></div><p className="section-intro">A few frames from a place made for pine-scented mornings and unhurried evenings.</p></div><div className="gallery-grid" {...reveal("gallery-grid")}>
        <GalleryButton index={0} src={image4} alt="Nature Treat Resort exterior and tents" className="gallery-item gallery-item--tall" onOpen={setLightboxIndex} /><GalleryButton index={1} src={image2} alt="Wooden room interior" className="gallery-item gallery-item--wide" onOpen={setLightboxIndex} /><GalleryButton index={2} src={image5} alt="Resort sitting area overlooking trees" className="gallery-item" onOpen={setLightboxIndex} /><GalleryButton index={3} src={image6} alt="Resort path at night" className="gallery-item" onOpen={setLightboxIndex} /><GalleryButton index={4} src={image} alt="Wooden resort cottages" className="gallery-item gallery-item--wide" onOpen={setLightboxIndex} /><GalleryButton index={5} src={image3} alt="Restaurant frontage" className="gallery-item" onOpen={setLightboxIndex} /><GalleryButton index={6} src={image7} alt="Wooden room with a sloped ceiling" className="gallery-item" onOpen={setLightboxIndex} />
      </div></div></section>

      <section id="booking" className="booking-section"><div className="container booking-grid"><div className="booking-intro"><p className="eyebrow eyebrow--light"><span /> Plan your escape</p><h2>Your mountain escape<br /><em>starts here.</em></h2><p>Share your travel details with us and connect directly with Nature Treat Resort.</p><div className="booking-contact"><span><Phone size={17} /> +91 91293 00073</span><span><MessageCircle size={17} /> WhatsApp enquiries welcome</span></div></div><form className="booking-form" onSubmit={handleEnquiry}><div className="form-row"><Field label="Full name *" name="name" placeholder="Your name" /><Field label="Mobile number *" name="phone" placeholder="+91 00000 00000" type="tel" /></div><div className="form-row"><Field label="Check-in *" name="checkIn" type="date" min={minDate} /><Field label="Check-out *" name="checkOut" type="date" min={minDate} /></div><div className="form-row"><Field label="Adults *" name="adults" type="number" min="1" placeholder="1" /><Field label="Children" name="children" type="number" min="0" placeholder="0" /></div><label className="field"><span>Accommodation preference *</span><select name="preference" defaultValue=""><option value="" disabled>Select a stay type</option><option>Classic Tent</option><option>Deluxe Room</option><option>Super Deluxe Room</option><option>Premium Room</option><option>Family Suite</option><option>Wooden Room</option><option>Not Sure Yet</option></select></label><label className="field"><span>Additional message</span><textarea name="message" placeholder="Tell us anything helpful about your stay" rows={3} /></label>{formMessage === "error" && <p className="form-feedback form-feedback--error">{formError}</p>}{formMessage === "success" && <p className="form-feedback form-feedback--success"><Check size={15} /> Your enquiry is ready to share in WhatsApp. Availability and final pricing will be confirmed by the resort.</p>}<button className="button button--gold button--full" type="submit">Send booking enquiry <ArrowRight size={16} /></button><p className="form-note">Your enquiry will be shared with the resort. Room availability and final pricing will be confirmed directly by the property.</p></form></div></section>

      <section className="timing-strip"><div><span>Check-in</span><strong>12:00 PM – 2:00 PM</strong></div><i /><div><span>Check-out</span><strong>11:00 AM</strong></div><p>Please confirm your preferred arrival time and special arrangements directly with the resort.</p></section>

      <section id="location" className="section section--cream location-section"><div className="container location-grid"><div className="location-copy" {...reveal("location-copy")}><p className="eyebrow"><span /> Find your way to nature</p><h2>Come a little<br /><em>closer to the hills.</em></h2><p>Nature Treat Resort</p><address>Village Dochi, Post Office Sadhupull,<br />Tehsil Kandaghat, Chail,<br />Himachal Pradesh 173215, India.</address><a href="tel:+919129300073" className="location-phone"><Phone size={16} /> +91 91293 00073</a><div className="location-actions"><a href="https://www.google.com/maps/search/?api=1&query=Nature+Treat+Resort+Sadhupul+Chail" target="_blank" rel="noreferrer" className="button button--forest">Get directions <ArrowRight size={16} /></a><a href="http://www.naturetreatresort.com/" target="_blank" rel="noreferrer" className="text-link">Visit website <ArrowRight size={16} /></a></div></div><div className="map-wrap" {...reveal("map")}><iframe title="Map showing Nature Treat Resort in Sadhupul, Chail" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3420.4835793070906!2d77.15688451120997!3d30.984890574357266!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39057fdb549950e3%3A0x5228a3e730c9e0db!2sNature%20Treat%20Resort!5e0!3m2!1sen!2sin!4v1798518872101!5m2!1sen!2sin" loading="lazy" referrerPolicy="strict-origin-when-cross-origin" /></div></div></section>

      <footer className="site-footer"><div className="container footer-grid"><div className="footer-brand"><div className="brand-mark brand-mark--footer"><span className="brand-symbol"><Mountain size={20} strokeWidth={1.5} /></span><span><strong>Nature Treat</strong><small>RESORT · SADHUPUL</small></span></div><p>A quiet hillside retreat in the heart of Himachal Pradesh, made for slower days and warmer stays.</p><span className="hindi">नेचर ट्रीट रिसॉर्ट</span></div><div className="footer-column"><h4>Explore</h4><button onClick={() => scrollTo("about")}>About the resort</button><button onClick={() => scrollTo("accommodation")}>Accommodation</button><button onClick={() => scrollTo("experiences")}>Experiences</button><button onClick={() => scrollTo("gallery")}>Gallery</button></div><div className="footer-column"><h4>Connect</h4><a href="tel:+919129300073">+91 91293 00073</a><a href="http://www.naturetreatresort.com/" target="_blank" rel="noreferrer">naturetreatresort.com</a><a href="https://www.google.com/maps/search/?api=1&query=Nature+Treat+Resort+Sadhupul+Chail" target="_blank" rel="noreferrer">Get directions</a></div><div className="footer-column footer-address"><h4>Visit</h4><p>Village Dochi, Post Office Sadhupull<br />Tehsil Kandaghat, Chail<br />Himachal Pradesh 173215</p></div></div><div className="container footer-bottom"><span>© 2026 Nature Treat Resort. All Rights Reserved.</span><span>Made for the mountains <Mountain size={13} /></span></div></footer>

      <a className="floating-whatsapp" href="https://wa.me/919129300073" target="_blank" rel="noreferrer" aria-label="Chat with Nature Treat Resort on WhatsApp"><MessageCircle size={21} /></a><a className="floating-call" href="tel:+919129300073" aria-label="Call Nature Treat Resort"><Phone size={19} /></a>

      {lightboxIndex !== null && <div className="lightbox" role="dialog" aria-modal="true" aria-label="Gallery lightbox" onClick={() => setLightboxIndex(null)}><button className="lightbox-close" onClick={() => setLightboxIndex(null)} aria-label="Close gallery"><X /></button><button className="lightbox-arrow lightbox-arrow--left" onClick={(event) => { event.stopPropagation(); setLightboxIndex((lightboxIndex + 6) % 7); }} aria-label="Previous image"><ChevronLeft /></button><img src={[image4, image2, image5, image6, image, image3, image7][lightboxIndex]} alt="Resort gallery enlarged" onClick={(event) => event.stopPropagation()} /><button className="lightbox-arrow lightbox-arrow--right" onClick={(event) => { event.stopPropagation(); setLightboxIndex((lightboxIndex + 1) % 7); }} aria-label="Next image"><ChevronRight /></button></div>}
    </main>
  );
}

function Amenity({ icon, label }: { icon: React.ReactNode; label: string }) {
  return <div className="amenity"><span>{icon}</span><strong>{label}</strong></div>;
}

function Destination({ imageSrc, title, distance, text }: { imageSrc: string; title: string; distance: string; text: string }) {
  return <article className="destination"><div className="destination-image"><img src={imageSrc} alt={`${title} near Nature Treat Resort`} loading="lazy" /><span>{distance}</span></div><div className="destination-copy"><h3>{title}</h3><p>{text}</p><ArrowRight size={16} /></div></article>;
}

function GalleryButton({ index, src, alt, className, onOpen }: { index: number; src: string; alt: string; className: string; onOpen: (index: number) => void }) {
  return <button className={className} onClick={() => onOpen(index)} aria-label={`Open ${alt}`}><img src={src} alt={alt} loading="lazy" /><span><Sparkles size={16} /></span></button>;
}

function Field({ label, name, placeholder, type = "text", min }: { label: string; name: string; placeholder?: string; type?: string; min?: string }) {
  return <label className="field"><span>{label}</span><input name={name} type={type} placeholder={placeholder} min={min} required={label.includes("*")} /></label>;
}
