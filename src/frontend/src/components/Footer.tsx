import { Clock, Heart, Mail, MapPin, Phone } from "lucide-react";
import { SiFacebook, SiInstagram, SiLinkedin, SiYoutube } from "react-icons/si";

const services = [
  "Personal Care",
  "Community Participation",
  "Supported Independent Living",
  "Support Coordination",
  "Capacity Building",
  "Plan Management",
];

export default function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

  return (
    <footer className="bg-[#071a1a] text-white" aria-label="Site footer">
      {/* Top section */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Column 1: Brand */}
          <div className="lg:col-span-1">
            <a href="#/" className="flex items-center gap-2.5 mb-5">
              <div className="w-9 h-9 rounded-xl bg-[#f5a623] flex items-center justify-center shadow-md">
                <Heart
                  className="w-5 h-5 text-white fill-white"
                  aria-hidden="true"
                />
              </div>
              <span className="font-serif text-xl text-white">CarePath</span>
            </a>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              Providing compassionate, person-centred disability support
              services across Australia. Your goals are our mission.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center text-white/60 hover:bg-[#f5a623] hover:text-white transition-all duration-200"
                aria-label="Facebook"
              >
                <SiFacebook className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center text-white/60 hover:bg-[#f5a623] hover:text-white transition-all duration-200"
                aria-label="Instagram"
              >
                <SiInstagram className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center text-white/60 hover:bg-[#f5a623] hover:text-white transition-all duration-200"
                aria-label="LinkedIn"
              >
                <SiLinkedin className="w-4 h-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center text-white/60 hover:bg-[#f5a623] hover:text-white transition-all duration-200"
                aria-label="YouTube"
              >
                <SiYoutube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-white font-bold text-sm tracking-widest uppercase mb-5 after:block after:w-8 after:h-0.5 after:bg-[#f5a623] after:mt-2">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {[
                { label: "Home", href: "#/" },
                { label: "Services", href: "#/services" },
                { label: "About Us", href: "#/about" },
                { label: "Contact Us", href: "#/contact" },
                { label: "Admin Panel", href: "#/admin" },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/60 hover:text-[#f5a623] text-sm transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-[#f5a623]/50 group-hover:bg-[#f5a623] transition-colors" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Our Services */}
          <div>
            <h3 className="text-white font-bold text-sm tracking-widest uppercase mb-5 after:block after:w-8 after:h-0.5 after:bg-[#f5a623] after:mt-2">
              Our Services
            </h3>
            <ul className="space-y-2.5">
              {services.map((service) => (
                <li key={service}>
                  <a
                    href="#/services"
                    className="text-white/60 hover:text-[#f5a623] text-sm transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-[#f5a623]/50 group-hover:bg-[#f5a623] transition-colors" />
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div>
            <h3 className="text-white font-bold text-sm tracking-widest uppercase mb-5 after:block after:w-8 after:h-0.5 after:bg-[#f5a623] after:mt-2">
              Contact Us
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin
                  className="w-4 h-4 text-[#f5a623] mt-0.5 flex-shrink-0"
                  aria-hidden="true"
                />
                <span className="text-white/60 text-sm">
                  123 Support Street, Sydney NSW 2000, Australia
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone
                  className="w-4 h-4 text-[#f5a623] flex-shrink-0"
                  aria-hidden="true"
                />
                <a
                  href="tel:1300000000"
                  className="text-white/60 hover:text-[#f5a623] text-sm transition-colors"
                >
                  1300 000 000
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail
                  className="w-4 h-4 text-[#f5a623] flex-shrink-0"
                  aria-hidden="true"
                />
                <a
                  href="mailto:info@carepath.com.au"
                  className="text-white/60 hover:text-[#f5a623] text-sm transition-colors"
                >
                  info@carepath.com.au
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock
                  className="w-4 h-4 text-[#f5a623] mt-0.5 flex-shrink-0"
                  aria-hidden="true"
                />
                <span className="text-white/60 text-sm">
                  Mon–Fri: 8am–6pm
                  <br />
                  24/7 Emergency Support
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4 flex-wrap justify-center md:justify-start">
            <span className="inline-flex items-center gap-2 bg-[#f5a623]/15 text-[#f5a623] border border-[#f5a623]/30 px-3 py-1.5 rounded-full text-xs font-bold tracking-wide">
              ✓ NDIS Registered Provider
            </span>
            <span className="text-white/40 text-sm">
              © {year} CarePath Support Services. All rights reserved.
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="#/"
              className="text-white/40 hover:text-white/70 text-xs transition-colors"
            >
              Privacy Policy
            </a>
            <span className="text-white/20">|</span>
            <a
              href="#/"
              className="text-white/40 hover:text-white/70 text-xs transition-colors"
            >
              Terms of Service
            </a>
            <span className="text-white/20">|</span>
            <a
              href={caffeineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/40 hover:text-white/70 text-xs transition-colors flex items-center gap-1"
            >
              Built with{" "}
              <Heart className="w-3 h-3 fill-current text-[#f5a623]" />{" "}
              caffeine.ai
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
