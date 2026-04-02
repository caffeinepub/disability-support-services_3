import { motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";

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

function StatCounter({
  value,
  label,
  suffix = "+",
  started,
}: { value: number; label: string; suffix?: string; started: boolean }) {
  const count = useCountUp(value, 1800, started);
  return (
    <div className="text-center">
      <div className="text-5xl font-bold text-white mb-2 font-serif">
        {count}
        {suffix}
      </div>
      <div className="text-white/70 text-sm font-medium tracking-wide uppercase">
        {label}
      </div>
    </div>
  );
}

const values = [
  {
    icon: "❤️",
    title: "Compassion First",
    desc: "Every interaction is guided by genuine care, respect, and empathy for each individual.",
  },
  {
    icon: "🤝",
    title: "Partnership",
    desc: "We work alongside participants and families as trusted partners, not just service providers.",
  },
  {
    icon: "⚡",
    title: "Empowerment",
    desc: "We build skills and confidence so participants can live life on their own terms.",
  },
  {
    icon: "🔍",
    title: "Transparency",
    desc: "Open, honest communication at every step — no hidden fees, no surprises.",
  },
  {
    icon: "🌟",
    title: "Excellence",
    desc: "We hold ourselves to the highest standards in training, practice, and service delivery.",
  },
  {
    icon: "🌱",
    title: "Growth",
    desc: "We are committed to continuous improvement — for our team and our participants.",
  },
];

export default function AboutPage() {
  const statsRef = useRef<HTMLDivElement>(null);
  const statsInView = useInView(statsRef, { once: true });

  return (
    <div>
      {/* ─── HERO ─── */}
      <section
        className="relative flex items-center justify-center text-center overflow-hidden"
        style={{
          minHeight: "600px",
          backgroundImage:
            "url('/assets/generated/about-hero-bg.dim_1920x700.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        aria-label="About hero"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/55 to-black/70" />
        <div className="relative z-10 container mx-auto px-4 py-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <nav
              className="flex justify-center gap-2 mb-6 text-sm"
              aria-label="Breadcrumb"
            >
              <a
                href="#/"
                className="text-white/60 hover:text-white transition-colors"
              >
                Home
              </a>
              <span className="text-white/40">/</span>
              <span className="text-[#f5a623] font-medium">About Us</span>
            </nav>
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl text-white mb-5">
              About CarePath
            </h1>
            <p className="text-white/80 text-lg sm:text-xl max-w-2xl mx-auto">
              Driven by compassion, guided by expertise — building better lives
              since 2008.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ─── MISSION / VISION ─── */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <span className="text-[#0d6e6e] font-semibold text-sm tracking-widest uppercase">
                Our Story
              </span>
              <h2 className="font-serif text-4xl lg:text-5xl text-gray-900 mt-2 mb-6">
                A Mission Born from{" "}
                <span className="text-[#0d6e6e]">Purpose</span>
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                CarePath was founded in 2008 with a simple but powerful belief:
                every person living with disability deserves world-class support
                that honours their dignity, respects their choices, and
                champions their potential.
              </p>
              <blockquote className="border-l-4 border-[#f5a623] pl-6 py-2 my-8">
                <p className="text-xl text-gray-700 italic font-serif leading-relaxed">
                  &ldquo;Our mission is not to do things for people — it is to
                  do things with them, empowering each participant to live the
                  life they choose.&rdquo;
                </p>
                <footer className="mt-3 text-sm text-gray-500 font-semibold">
                  — Jennifer Walsh, Founder & CEO
                </footer>
              </blockquote>
              <p className="text-gray-600 leading-relaxed">
                Today, CarePath supports over 500 participants across New South
                Wales and Victoria, with a team of 50+ dedicated professionals.
                We are proud NDIS Registered Providers, committed to the highest
                standards of care and continuous improvement.
              </p>
              <div className="mt-8">
                <a
                  href="#/contact"
                  data-ocid="about.mission.primary_button"
                  className="inline-block bg-[#0d6e6e] text-white px-8 py-3.5 rounded-full font-bold hover:bg-[#0a5a5a] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
                >
                  Work With Us
                </a>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="/assets/generated/about-team.dim_800x600.jpg"
                  alt="CarePath team working together"
                  className="w-full h-[480px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-sm rounded-xl px-5 py-3 shadow-lg">
                  <p className="text-[#0d6e6e] font-bold text-sm">
                    ✓ NDIS Registered Provider
                  </p>
                  <p className="text-gray-500 text-xs">
                    Since 2008 · 500+ Participants
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── STATS ─── */}
      <section className="py-20 lg:py-24 bg-[#0a4a4a]" ref={statsRef}>
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-10">
            <StatCounter
              value={500}
              label="Active Participants"
              started={statsInView}
            />
            <StatCounter
              value={15}
              label="Years Experience"
              started={statsInView}
            />
            <StatCounter
              value={98}
              label="Satisfaction Rate"
              suffix="%"
              started={statsInView}
            />
            <StatCounter
              value={50}
              label="Team Members"
              started={statsInView}
            />
          </div>
        </div>
      </section>

      {/* ─── VALUES ─── */}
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
              What We Stand For
            </span>
            <h2 className="font-serif text-4xl lg:text-5xl text-gray-900 mt-2 mb-4">
              Our Core Values
            </h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">
              These values are not just words — they guide every decision we
              make and every service we deliver.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                className="bg-white rounded-2xl p-7 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-gray-100"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                data-ocid={`about.values.item.${i + 1}`}
              >
                <div className="text-4xl mb-4">{v.icon}</div>
                <h3 className="font-bold text-gray-900 text-xl mb-2">
                  {v.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  {v.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── TEAM ─── */}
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
              The People Behind CarePath
            </span>
            <h2 className="font-serif text-4xl lg:text-5xl text-gray-900 mt-2 mb-4">
              Meet Our Team
            </h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">
              Passionate, experienced, and deeply committed to making a genuine
              difference.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              {
                name: "Sarah Mitchell",
                role: "Support Coordinator",
                bio: "10+ years guiding NDIS participants with warmth and genuine dedication.",
                img: "/assets/generated/team-sarah.dim_400x400.jpg",
              },
              {
                name: "Michael Chen",
                role: "Senior Support Worker",
                bio: "Passionate about person-centred care and empowering independence every day.",
                img: "/assets/generated/team-michael.dim_400x400.jpg",
              },
              {
                name: "Emily Roberts",
                role: "Plan Manager",
                bio: "Expert in NDIS plan management, ensuring participants get maximum value.",
                img: "/assets/generated/team-emily.dim_400x400.jpg",
              },
            ].map((member, i) => (
              <motion.div
                key={member.name}
                className="text-center group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                data-ocid={`about.team.item.${i + 1}`}
              >
                <div className="relative w-48 h-48 mx-auto mb-5 rounded-full overflow-hidden border-4 border-[#0d6e6e]/20 group-hover:border-[#f5a623] transition-colors duration-300">
                  <img
                    src={member.img}
                    alt={member.name}
                    className="w-full h-full object-cover object-top"
                    loading="lazy"
                  />
                </div>
                <h3 className="font-bold text-gray-900 text-xl">
                  {member.name}
                </h3>
                <p className="text-[#0d6e6e] font-semibold text-sm mb-2">
                  {member.role}
                </p>
                <p className="text-gray-500 text-sm leading-relaxed max-w-xs mx-auto">
                  {member.bio}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section
        className="relative py-20 lg:py-28"
        style={{
          backgroundImage:
            "url('/assets/generated/cta-section-bg.dim_1920x600.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-[#071a1a]/82" />
        <motion.div
          className="relative z-10 container mx-auto px-4 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-serif text-4xl lg:text-5xl text-white mb-5">
            Join the CarePath Family
          </h2>
          <p className="text-white/70 text-lg max-w-xl mx-auto mb-8">
            Discover how our dedicated team can support your NDIS journey and
            help you live life on your terms.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#/contact"
              data-ocid="about.cta.primary_button"
              className="bg-[#f5a623] text-white px-10 py-4 rounded-full font-bold hover:bg-[#e09510] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              Get Started Today
            </a>
            <a
              href="#/services"
              data-ocid="about.cta.secondary_button"
              className="border-2 border-white text-white px-10 py-4 rounded-full font-bold hover:bg-white hover:text-[#071a1a] transition-all duration-300 hover:-translate-y-1"
            >
              Explore Our Services
            </a>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
