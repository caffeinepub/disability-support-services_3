import { motion } from "motion/react";
import { useState } from "react";
import { SAMPLE_SERVICES } from "../data/sampleServices";
import { useServiceListings } from "../hooks/useQueries";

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

const serviceVideoIds: Record<string, string> = {
  "Personal Care": "dQw4w9WgXcQ",
  "Community Participation": "dQw4w9WgXcQ",
  "Support Coordination": "dQw4w9WgXcQ",
  "Supported Independent Living": "dQw4w9WgXcQ",
  "Capacity Building": "dQw4w9WgXcQ",
  "Plan Management": "dQw4w9WgXcQ",
  "Daily Living": "dQw4w9WgXcQ",
  "Therapy Support": "dQw4w9WgXcQ",
  Transport: "dQw4w9WgXcQ",
};

// Rotating border gradient colors for video cards
const borderGradients = [
  "linear-gradient(135deg, #0d6e6e, #f5a623)",
  "linear-gradient(135deg, #1a8a8a, #e05c97)",
  "linear-gradient(135deg, #0a5a8a, #f5a623)",
  "linear-gradient(135deg, #6a3ea1, #0d9e6e)",
  "linear-gradient(135deg, #c0392b, #0d6e6e)",
  "linear-gradient(135deg, #f5a623, #0a5a8a)",
];

const borderSolidColors = [
  "#0d6e6e",
  "#1a8a8a",
  "#0a5a8a",
  "#6a3ea1",
  "#c0392b",
  "#f5a623",
];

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

const serviceFeatures: Record<string, string[]> = {
  "Personal Care": [
    "Personal hygiene & grooming",
    "Meal preparation & feeding support",
    "Medication management",
    "Mobility assistance & transfers",
    "Continence management",
  ],
  "Community Participation": [
    "Social outings & events",
    "Volunteering & community groups",
    "Arts, music & recreational programs",
    "Shopping & everyday errands",
    "Attending appointments & classes",
  ],
  "Supported Independent Living": [
    "In-home support with daily routines",
    "Shared accommodation options",
    "Overnight & sleepover support",
    "24/7 high-needs care coordination",
    "Skill development for independence",
  ],
  "Support Coordination": [
    "NDIS plan implementation",
    "Connecting to service providers",
    "Crisis support & problem-solving",
    "Plan review preparation",
    "Informal support network building",
  ],
  "Capacity Building": [
    "Life skills training",
    "Employment readiness programs",
    "Financial literacy coaching",
    "Health & wellbeing coaching",
    "Social skill development",
  ],
  "Plan Management": [
    "Invoice processing & payment",
    "Budget tracking & reporting",
    "Provider registration assistance",
    "Financial record keeping",
    "Flexible provider choice",
  ],
};

export default function ServicesPage() {
  const { data: servicesData } = useServiceListings();
  const services =
    servicesData && servicesData.length > 0 ? servicesData : defaultServices;

  const [playingVideos, setPlayingVideos] = useState<Record<string, boolean>>(
    {},
  );

  const handlePlay = (key: string) => {
    setPlayingVideos((prev) => ({ ...prev, [key]: true }));
  };

  const videoServices = services.slice(0, 6);

  return (
    <div>
      {/* ─── HERO ─── */}
      <section
        className="relative flex items-center justify-center text-center overflow-hidden"
        style={{
          minHeight: "600px",
          backgroundImage:
            "url('/assets/generated/services-hero-bg.dim_1920x700.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        aria-label="Services hero"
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
              <span className="text-[#f5a623] font-medium">Services</span>
            </nav>
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl text-white mb-5">
              Our Services
            </h1>
            <p className="text-white/80 text-lg sm:text-xl max-w-2xl mx-auto">
              Comprehensive NDIS support services tailored to your unique goals
              and lifestyle.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ─── SERVICE SECTIONS ─── */}
      {services.map((service, i) => {
        const isEven = i % 2 === 0;
        const imgSrc = getServiceImage(
          service.title,
          service.photo as { getDirectURL: () => string } | undefined,
        );
        const features = serviceFeatures[service.title] || [];
        const descLines = service.longDescription.split("\n").filter(Boolean);
        const borderColor = borderSolidColors[i % borderSolidColors.length];
        const borderGradient = borderGradients[i % borderGradients.length];

        return (
          <section
            key={service.id}
            className={`py-20 lg:py-28 ${isEven ? "bg-white" : "bg-gray-50"}`}
            id={`service-${service.id}`}
          >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div
                className={`flex flex-col ${
                  isEven ? "lg:flex-row" : "lg:flex-row-reverse"
                } gap-12 lg:gap-16 items-start`}
              >
                {/* Image column with decorative border */}
                <motion.div
                  className="w-full lg:w-1/2"
                  initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7 }}
                >
                  {/* Gradient border wrapper */}
                  <div
                    className="rounded-2xl p-[4px] shadow-2xl"
                    style={{ background: borderGradient }}
                  >
                    <div className="rounded-2xl overflow-hidden">
                      <img
                        src={imgSrc}
                        alt={service.title}
                        className="w-full h-80 lg:h-96 object-cover block"
                        loading="lazy"
                      />
                    </div>
                  </div>
                  {/* Accent corner lines */}
                  <div className="flex gap-2 mt-3 justify-end">
                    <span
                      className="inline-block w-8 h-1 rounded-full"
                      style={{ background: borderColor }}
                    />
                    <span
                      className="inline-block w-4 h-1 rounded-full opacity-50"
                      style={{ background: borderColor }}
                    />
                    <span
                      className="inline-block w-2 h-1 rounded-full opacity-30"
                      style={{ background: borderColor }}
                    />
                  </div>
                </motion.div>

                {/* Content */}
                <motion.div
                  className="w-full lg:w-1/2"
                  initial={{ opacity: 0, x: isEven ? 40 : -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7 }}
                >
                  <span
                    className="font-semibold text-sm tracking-widest uppercase"
                    style={{ color: borderColor }}
                  >
                    Service {String(i + 1).padStart(2, "0")}
                  </span>
                  <h2 className="font-serif text-3xl lg:text-4xl text-gray-900 mt-2 mb-4">
                    {service.title}
                  </h2>
                  <p className="text-gray-600 leading-relaxed mb-6">
                    {descLines[0] || service.shortDescription}
                  </p>
                  {features.length > 0 && (
                    <ul className="space-y-2 mb-8">
                      {features.map((f) => (
                        <li
                          key={f}
                          className="flex items-center gap-3 text-gray-700 text-sm"
                        >
                          <span
                            className="w-5 h-5 rounded-full flex items-center justify-center font-bold flex-shrink-0 text-white text-xs"
                            style={{ background: borderColor }}
                          >
                            ✓
                          </span>
                          {f}
                        </li>
                      ))}
                    </ul>
                  )}
                  <a
                    href="#/contact"
                    data-ocid={`services.service.${i + 1}.primary_button`}
                    className="inline-block text-white px-8 py-3.5 rounded-full font-bold transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
                    style={{ background: borderColor }}
                  >
                    Get This Service →
                  </a>
                </motion.div>
              </div>
            </div>
          </section>
        );
      })}

      {/* ─── VIDEO GALLERY SECTION ─── */}
      <section className="py-24 lg:py-32 bg-[#071a1a]" id="service-videos">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-[#f5a623] font-semibold text-sm tracking-widest uppercase mb-3 block">
              Watch &amp; Learn
            </span>
            <h2 className="font-serif text-4xl lg:text-5xl text-white mb-5">
              Our Services in Action
            </h2>
            <p className="text-white/65 text-lg max-w-2xl mx-auto">
              See how each of our services makes a real difference. Watch the
              video for the service you're interested in.
            </p>
            {/* Decorative divider */}
            <div className="flex items-center justify-center gap-3 mt-8">
              <span className="h-px w-16 bg-gradient-to-r from-transparent to-[#0d6e6e]" />
              <span className="w-3 h-3 rounded-full bg-[#f5a623]" />
              <span className="h-px w-16 bg-gradient-to-l from-transparent to-[#0d6e6e]" />
            </div>
          </motion.div>

          {/* Video Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
            {videoServices.map((service, i) => {
              const imgSrc = getServiceImage(
                service.title,
                service.photo as { getDirectURL: () => string } | undefined,
              );
              const videoId = serviceVideoIds[service.title] || "dQw4w9WgXcQ";
              const isPlaying = !!playingVideos[`gallery-${service.id}`];
              const gradient = borderGradients[i % borderGradients.length];
              const solidColor =
                borderSolidColors[i % borderSolidColors.length];

              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="group"
                >
                  {/* Card */}
                  <div
                    className="rounded-2xl p-[3px] shadow-2xl transition-transform duration-300 group-hover:-translate-y-2"
                    style={{ background: gradient }}
                  >
                    <div className="rounded-2xl bg-[#0a2828] overflow-hidden">
                      {/* Service label bar */}
                      <div
                        className="px-4 py-3 flex items-center gap-3"
                        style={{
                          background: `linear-gradient(90deg, ${solidColor}22, transparent)`,
                          borderBottom: `1px solid ${solidColor}44`,
                        }}
                      >
                        <span
                          className="w-2 h-2 rounded-full flex-shrink-0"
                          style={{ background: solidColor }}
                        />
                        <span className="text-white/90 font-semibold text-sm tracking-wide">
                          {service.title}
                        </span>
                        <span
                          className="ml-auto text-xs font-medium px-2 py-0.5 rounded-full"
                          style={{
                            background: `${solidColor}33`,
                            color: solidColor,
                          }}
                        >
                          Service {String(i + 1).padStart(2, "0")}
                        </span>
                      </div>

                      {/* Video thumbnail / player */}
                      <div
                        className="relative w-full"
                        style={{ paddingBottom: "56.25%" }}
                      >
                        {isPlaying ? (
                          <iframe
                            className="absolute inset-0 w-full h-full"
                            src={`https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1&autoplay=1`}
                            title={`${service.title} video`}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                          />
                        ) : (
                          <button
                            type="button"
                            className="absolute inset-0 w-full h-full cursor-pointer focus:outline-none focus-visible:ring-2"
                            style={{
                              // @ts-expect-error css variable
                              "--tw-ring-color": solidColor,
                            }}
                            onClick={() => handlePlay(`gallery-${service.id}`)}
                            aria-label={`Play ${service.title} video`}
                            data-ocid={`services.video_gallery.${i + 1}.play`}
                          >
                            <img
                              src={imgSrc}
                              alt={`${service.title} video thumbnail`}
                              className="w-full h-full object-cover"
                            />
                            {/* Overlay */}
                            <span className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors duration-300" />
                            {/* Play button */}
                            <span className="absolute inset-0 flex items-center justify-center">
                              <span
                                className="w-16 h-16 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 group-hover:scale-110"
                                style={{ background: solidColor }}
                                aria-hidden="true"
                              >
                                <svg
                                  viewBox="0 0 24 24"
                                  fill="white"
                                  className="w-7 h-7 ml-1"
                                  role="img"
                                  aria-hidden="true"
                                >
                                  <title>Play</title>
                                  <polygon points="5,3 19,12 5,21" />
                                </svg>
                              </span>
                            </span>
                          </button>
                        )}
                      </div>

                      {/* Bottom info */}
                      <div className="px-4 py-3 flex items-center gap-2">
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          className="w-4 h-4 flex-shrink-0"
                          style={{ color: solidColor }}
                          aria-hidden="true"
                        >
                          <circle cx="12" cy="12" r="10" />
                          <polygon
                            points="10,8 16,12 10,16"
                            fill="currentColor"
                            stroke="none"
                          />
                        </svg>
                        <span className="text-white/50 text-xs">
                          Click to watch the {service.title.toLowerCase()}{" "}
                          service video
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Bottom note */}
          <motion.p
            className="text-center text-white/40 text-sm mt-12"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Replace sample videos with your real footage via the{" "}
            <a href="#/admin" className="text-[#f5a623] hover:underline">
              admin panel
            </a>
            .
          </motion.p>
        </div>
      </section>

      {/* ─── CTA BANNER ─── */}
      <section
        className="relative py-20 lg:py-24"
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
            Ready to Access These Services?
          </h2>
          <p className="text-white/70 text-lg max-w-2xl mx-auto mb-8">
            Our friendly team will help you understand your NDIS plan and match
            you with the right supports.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#/contact"
              data-ocid="services.cta.primary_button"
              className="bg-[#f5a623] text-white px-10 py-4 rounded-full font-bold hover:bg-[#e09510] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              Contact Us Today
            </a>
            <a
              href="tel:1300000000"
              data-ocid="services.cta.secondary_button"
              className="border-2 border-white text-white px-10 py-4 rounded-full font-bold hover:bg-white hover:text-[#071a1a] transition-all duration-300 hover:-translate-y-1"
            >
              📞 1300 000 000
            </a>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
