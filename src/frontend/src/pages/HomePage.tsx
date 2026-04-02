import { motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { SAMPLE_SERVICES } from "../data/sampleServices";
import { useServiceListings } from "../hooks/useQueries";

// --- Static fallback data ---
const defaultServices = SAMPLE_SERVICES;

const serviceImages: Record<string, string> = {
  "Personal Care": "/assets/generated/service-personal-care.dim_600x400.jpg",
  "Community Participation":
    "/assets/generated/service-community-participation.dim_600x400.jpg",
  "Supported Independent Living":
    "/assets/generated/service-supported-living.dim_800x600.jpg",
  "Support Coordination":
    "/assets/generated/service-support-coordination.dim_800x600.jpg",
  "Capacity Building":
    "/assets/generated/service-capacity-building.dim_800x600.jpg",
  "Plan Management":
    "/assets/generated/service-plan-management.dim_800x600.jpg",
  "Daily Living": "/assets/generated/service-daily-living.dim_800x600.jpg",
  "Therapy Support":
    "/assets/generated/service-therapy-support.dim_600x400.jpg",
  Transport: "/assets/generated/service-transport.dim_600x400.jpg",
};

const getServiceImage = (
  title: string,
  photo?: { getDirectURL: () => string },
): string => {
  if (photo) {
    const url = photo.getDirectURL();
    if (!url.includes("placeholder")) return url;
  }
  return (
    serviceImages[title] ||
    "/assets/generated/service-daily-living.dim_800x600.jpg"
  );
};

// --- Count-up hook ---
function useCountUp(target: number, duration = 2000, started = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!started) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, started]);
  return count;
}

function StatCard({
  value,
  label,
  suffix = "+",
  started,
}: { value: number; label: string; suffix?: string; started: boolean }) {
  const count = useCountUp(value, 2000, started);
  return (
    <div className="text-center">
      <div className="text-5xl lg:text-6xl font-bold text-white mb-2 font-serif">
        {count}
        {suffix}
      </div>
      <div className="text-white/70 text-sm font-medium tracking-wide uppercase">
        {label}
      </div>
    </div>
  );
}

export default function HomePage() {
  const { data: servicesData } = useServiceListings();
  const services = (
    servicesData && servicesData.length > 0 ? servicesData : defaultServices
  ).slice(0, 6);

  const statsRef = useRef<HTMLDivElement>(null);
  const statsInView = useInView(statsRef, { once: true });

  const [heroLoaded, setHeroLoaded] = useState(false);
  useEffect(() => {
    setHeroLoaded(true);
  }, []);

  const testimonials = [
    {
      quote:
        "CarePath transformed our son's quality of life. The team truly goes above and beyond with compassion and expertise.",
      name: "Margaret T.",
      role: "Parent of participant",
      img: "/assets/generated/testimonial-margaret.dim_200x200.jpg",
    },
    {
      quote:
        "I finally feel heard and supported in my NDIS journey. My support coordinator is absolutely phenomenal.",
      name: "James R.",
      role: "NDIS Participant",
      img: "/assets/generated/testimonial-james.dim_200x200.jpg",
    },
    {
      quote:
        "As a community nurse, I refer my patients to CarePath with total confidence. Their standards are exceptional.",
      name: "Dr. Lisa H.",
      role: "Healthcare Professional",
      img: "/assets/generated/testimonial-lisa.dim_200x200.jpg",
    },
  ];

  const features = [
    {
      icon: "🏆",
      title: "NDIS Expertise",
      desc: "Registered NDIS provider with deep knowledge of plans, funding, and pathways.",
    },
    {
      icon: "❤️",
      title: "Person-Centred",
      desc: "Every plan is built around YOUR goals, preferences, and unique needs.",
    },
    {
      icon: "🕐",
      title: "24/7 Support",
      desc: "Around-the-clock support for when you need it most — day or night.",
    },
    {
      icon: "👥",
      title: "Qualified Team",
      desc: "All staff are fully trained, police-checked, and genuinely passionate.",
    },
  ];

  const steps = [
    {
      num: "01",
      icon: "📞",
      title: "Get in Touch",
      desc: "Call us or fill out the form. We'll arrange a free, no-obligation consultation to understand your needs.",
    },
    {
      num: "02",
      icon: "📋",
      title: "Create Your Plan",
      desc: "Together, we design a personalised support plan aligned to your NDIS goals and budget.",
    },
    {
      num: "03",
      icon: "🚀",
      title: "Start Your Journey",
      desc: "Your dedicated support team begins services. We review and adapt your plan as your needs evolve.",
    },
  ];

  return (
    <div>
      {/* ─── 1. HERO ─── */}
      <section
        className="relative min-h-screen flex flex-col items-center justify-center text-center overflow-hidden"
        style={{
          backgroundImage:
            "url('/assets/generated/home-hero-bg.dim_1920x1080.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        }}
        aria-label="Hero section"
      >
        {/* Overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, #0B4A4B99, #0B4A4B80, #0B4A4BB3)",
          }}
        />

        <div className="relative z-10 container mx-auto px-4 sm:px-6 py-32">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={heroLoaded ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, ease: "easeOut" }}
          >
            <span className="inline-block bg-[#f5a623]/20 text-[#f5a623] border border-[#f5a623]/40 px-4 py-1.5 rounded-full text-sm font-semibold tracking-wide mb-6">
              ✓ NDIS Registered Provider
            </span>
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl xl:text-8xl text-white leading-tight mb-6 max-w-5xl mx-auto">
              Empowering Lives,
              <br />
              <span className="text-[#f5a623]">Building Futures</span>
            </h1>
            <p className="text-white/80 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
              Premium disability support services designed around you. We
              partner with NDIS participants to achieve independence,
              connection, and a life full of purpose.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#/services"
                data-ocid="home.primary_button"
                className="bg-[#f5a623] text-white px-8 py-4 rounded-full text-base font-bold hover:bg-[#e09510] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                Explore Our Services
              </a>
              <a
                href="#/contact"
                data-ocid="home.secondary_button"
                className="border-2 border-white text-white px-8 py-4 rounded-full text-base font-bold hover:bg-white hover:text-[#0a4a4a] transition-all duration-300 hover:-translate-y-1"
              >
                Contact Us
              </a>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Number.POSITIVE_INFINITY, duration: 2 }}
        >
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center pt-1.5">
            <div className="w-1.5 h-1.5 bg-white rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* ─── 2. TRUST STRIP ─── */}
      <section className="bg-white border-b border-gray-100 py-6">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center items-center gap-6 lg:gap-10">
            {[
              { icon: "✓", text: "NDIS Registered Provider" },
              { icon: "👥", text: "500+ Active Participants" },
              { icon: "⭐", text: "98% Satisfaction Rate" },
              { icon: "🕐", text: "24/7 Support Available" },
              { icon: "🏆", text: "15+ Years Experience" },
            ].map((item) => (
              <div key={item.text} className="flex items-center gap-2.5">
                <span className="text-lg">{item.icon}</span>
                <span className="text-sm font-semibold text-gray-700">
                  {item.text}
                </span>
                <span className="hidden lg:block w-px h-4 bg-gray-200 ml-4" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 3. SERVICES PREVIEW ─── */}
      <section className="py-20 lg:py-28 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-[#0d6e6e] font-semibold text-sm tracking-widest uppercase">
              What We Offer
            </span>
            <h2 className="font-serif text-4xl lg:text-5xl text-gray-900 mt-2 mb-4">
              Our Services
            </h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">
              Tailored NDIS support designed around your individual goals and
              aspirations.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, i) => (
              <motion.article
                key={service.id}
                className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group border-2 border-transparent hover:border-[#0d6e6e] ring-1 ring-gray-100 hover:ring-[#0d6e6e]/30"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                data-ocid={`home.services.item.${i + 1}`}
              >
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={getServiceImage(
                      service.title,
                      service.photo as
                        | { getDirectURL: () => string }
                        | undefined,
                    )}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-gray-900 text-xl mb-2">
                    {service.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed line-clamp-2 mb-4">
                    {service.shortDescription}
                  </p>
                  <a
                    href="#/services"
                    className="inline-flex items-center gap-2 text-[#0d6e6e] font-semibold text-sm hover:gap-3 transition-all duration-200"
                  >
                    Learn More <span aria-hidden="true">→</span>
                  </a>
                </div>
              </motion.article>
            ))}
          </div>
          <div className="text-center mt-12">
            <a
              href="#/services"
              data-ocid="home.services.primary_button"
              className="inline-block bg-[#0d6e6e] text-white px-10 py-4 rounded-full font-bold hover:bg-[#0a5a5a] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              View All Services
            </a>
          </div>
        </div>
      </section>

      {/* ─── 4. HOW IT WORKS ─── */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-[#0d6e6e] font-semibold text-sm tracking-widest uppercase">
              Simple Process
            </span>
            <h2 className="font-serif text-4xl lg:text-5xl text-gray-900 mt-2 mb-4">
              How It Works
            </h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">
              Getting started with CarePath is simple, supportive, and
              completely guided by our team.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 relative">
            {/* Connecting line */}
            <div className="hidden md:block absolute top-16 left-1/4 right-1/4 h-0.5 bg-gradient-to-r from-[#0d6e6e]/20 via-[#f5a623] to-[#0d6e6e]/20" />
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                className="text-center relative"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
              >
                <div className="w-28 h-28 mx-auto mb-6 rounded-full bg-gradient-to-br from-[#0d6e6e] to-[#0a5a5a] flex items-center justify-center shadow-lg relative">
                  <span className="text-4xl">{step.icon}</span>
                  <span className="absolute -top-2 -right-2 w-8 h-8 bg-[#f5a623] rounded-full flex items-center justify-center text-white text-xs font-bold">
                    {step.num}
                  </span>
                </div>
                <h3 className="font-bold text-gray-900 text-xl mb-3">
                  {step.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed max-w-xs mx-auto">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 5. WHY CHOOSE US ─── */}
      <section className="py-20 lg:py-28 bg-[#071a1a]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-[#f5a623] font-semibold text-sm tracking-widest uppercase">
              Why CarePath
            </span>
            <h2 className="font-serif text-4xl lg:text-5xl text-white mt-2 mb-4">
              Why Choose Us
            </h2>
            <p className="text-white/60 text-lg max-w-2xl mx-auto">
              We are more than a service provider — we are your trusted partner
              in achieving independence and fulfilment.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-7 hover:bg-white/15 transition-all duration-300 hover:-translate-y-2"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <div className="text-4xl mb-4">{f.icon}</div>
                <h3 className="font-bold text-white text-lg mb-2">{f.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed">
                  {f.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 6. STATS ─── */}
      <section className="py-20 lg:py-28 bg-[#0a4a4a]" ref={statsRef}>
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-10">
            <StatCard
              value={500}
              label="Active Participants"
              started={statsInView}
            />
            <StatCard
              value={15}
              label="Years Experience"
              started={statsInView}
            />
            <StatCard
              value={98}
              label="Satisfaction Rate"
              suffix="%"
              started={statsInView}
            />
            <StatCard value={50} label="Team Members" started={statsInView} />
          </div>
        </div>
      </section>

      {/* ─── 7. TESTIMONIALS ─── */}
      <section
        className="relative py-20 lg:py-28"
        style={{
          backgroundImage:
            "url('/assets/generated/testimonials-bg-new.dim_1920x800.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        }}
      >
        <div className="absolute inset-0 bg-white/75 backdrop-blur-[1px]" />
        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-[#0d6e6e] font-semibold text-sm tracking-widest uppercase">
              Testimonials
            </span>
            <h2 className="font-serif text-4xl lg:text-5xl text-gray-900 mt-2 mb-4">
              What Our Families Say
            </h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">
              Real stories from real people whose lives have been changed by
              CarePath support.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                className="bg-white rounded-2xl p-8 border-2 border-[#0d6e6e]/20 hover:border-[#0d6e6e]/60 transition-all duration-300 hover:-translate-y-1 relative overflow-hidden before:absolute before:inset-x-0 before:top-0 before:h-1 before:bg-gradient-to-r before:from-[#0d6e6e] before:via-[#f5a623] before:to-[#0d6e6e]"
                style={{
                  boxShadow:
                    "0 4px 24px 0 rgba(10,74,74,0.13), 0 1.5px 6px 0 rgba(10,74,74,0.08)",
                }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                data-ocid={`home.testimonials.item.${i + 1}`}
              >
                <div className="flex gap-0.5 mb-5" aria-hidden="true">
                  <span className="text-[#f5a623] text-xl">★</span>
                  <span className="text-[#f5a623] text-xl">★</span>
                  <span className="text-[#f5a623] text-xl">★</span>
                  <span className="text-[#f5a623] text-xl">★</span>
                  <span className="text-[#f5a623] text-xl">★</span>
                </div>
                <blockquote className="text-gray-600 leading-relaxed mb-6 italic">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <div className="flex items-center gap-3">
                  <img
                    src={t.img}
                    alt={t.name}
                    className="w-12 h-12 rounded-full object-cover object-top shadow-lg ring-2 ring-[#0d6e6e]/20"
                  />
                  <div>
                    <div className="font-bold text-gray-900 text-sm">
                      {t.name}
                    </div>
                    <div className="text-gray-400 text-xs">{t.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 8. TEAM PREVIEW ─── */}
      <section className="py-20 lg:py-28 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-[#0d6e6e] font-semibold text-sm tracking-widest uppercase">
              Our Team
            </span>
            <h2 className="font-serif text-4xl lg:text-5xl text-gray-900 mt-2 mb-4">
              Meet the People Behind CarePath
            </h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">
              Passionate professionals dedicated to making a genuine difference
              in your life.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              {
                name: "Sarah Mitchell",
                role: "Support Coordinator",
                bio: "10+ years guiding participants through NDIS pathways with warmth and expertise.",
                img: "/assets/generated/team-sarah.dim_400x400.jpg",
              },
              {
                name: "Michael Chen",
                role: "Senior Support Worker",
                bio: "Dedicated to person-centred care and empowering participants to achieve their goals.",
                img: "/assets/generated/team-michael.dim_400x400.jpg",
              },
              {
                name: "Emily Roberts",
                role: "Plan Manager",
                bio: "Specialist in NDIS plan management, ensuring every dollar works hard for participants.",
                img: "/assets/generated/team-emily.dim_400x400.jpg",
              },
            ].map((member, i) => (
              <motion.div
                key={member.name}
                className="bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 text-center border-2 border-transparent hover:border-[#0d6e6e]/40 ring-2 ring-[#0d6e6e]/10 hover:ring-[#0d6e6e]/30"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                data-ocid={`home.team.item.${i + 1}`}
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={member.img}
                    alt={member.name}
                    className="w-full h-full object-cover object-top"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-gray-900 text-lg">
                    {member.name}
                  </h3>
                  <p className="text-[#0d6e6e] font-semibold text-sm mb-2">
                    {member.role}
                  </p>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    {member.bio}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 9. CTA BANNER ─── */}
      <section
        className="relative py-20 lg:py-28"
        style={{
          backgroundImage:
            "url('/assets/generated/cta-section-bg.dim_1920x600.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        }}
      >
        <div className="absolute inset-0 bg-[#071a1a]/80" />
        <motion.div
          className="relative z-10 container mx-auto px-4 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-[#f5a623] font-semibold text-sm tracking-widest uppercase">
            Take the First Step
          </span>
          <h2 className="font-serif text-4xl lg:text-6xl text-white mt-3 mb-5">
            Ready to Start Your NDIS Journey?
          </h2>
          <p className="text-white/70 text-lg max-w-2xl mx-auto mb-10">
            Our team is ready to listen, understand, and build a support plan
            that truly fits your life. No pressure — just genuine support.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#/contact"
              data-ocid="home.cta.primary_button"
              className="bg-[#f5a623] text-white px-10 py-4 rounded-full font-bold text-base hover:bg-[#e09510] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              Get Started Today
            </a>
            <a
              href="tel:1300000000"
              data-ocid="home.cta.secondary_button"
              className="border-2 border-white text-white px-10 py-4 rounded-full font-bold text-base hover:bg-white hover:text-[#071a1a] transition-all duration-300 hover:-translate-y-1"
            >
              📞 Call Us Now
            </a>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
