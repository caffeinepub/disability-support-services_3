import { Heart, Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";
import { SiFacebook, SiInstagram, SiLinkedin } from "react-icons/si";

const navLinks = [
  { label: "Home", href: "#/" },
  { label: "Services", href: "#/services" },
  { label: "About", href: "#/about" },
  { label: "Contact", href: "#/contact" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHash, setActiveHash] = useState(window.location.hash || "#/");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    const handleHash = () => setActiveHash(window.location.hash || "#/");
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("hashchange", handleHash);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("hashchange", handleHash);
    };
  }, []);

  const isActive = (href: string) => {
    if (href === "#/")
      return activeHash === "#/" || activeHash === "#" || activeHash === "";
    return activeHash.startsWith(href);
  };

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-primary focus:text-white focus:px-4 focus:py-2 focus:rounded-lg"
      >
        Skip to main content
      </a>

      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
          scrolled ? "bg-[#0a4a4a] shadow-2xl" : "bg-transparent"
        }`}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <a
              href="#/"
              className="flex items-center gap-2.5 group"
              aria-label="CarePath Support Services – Home"
              data-ocid="nav.link"
            >
              <div className="w-9 h-9 rounded-xl bg-[#f5a623] flex items-center justify-center shadow-md">
                <Heart
                  className="w-5 h-5 text-white fill-white"
                  aria-hidden="true"
                />
              </div>
              <div>
                <span className="font-serif text-xl text-white leading-none block tracking-tight">
                  CarePath
                </span>
                <span className="text-[10px] font-medium text-white/70 leading-none mt-0.5 block tracking-widest uppercase">
                  Support Services
                </span>
              </div>
            </a>

            {/* Desktop Nav */}
            <nav
              className="hidden lg:flex items-center gap-1"
              aria-label="Primary navigation"
            >
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  data-ocid="nav.link"
                  className={`px-5 py-2 rounded-lg text-sm font-semibold transition-all duration-200 relative group ${
                    isActive(link.href)
                      ? "text-[#f5a623]"
                      : "text-white/90 hover:text-white"
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-[#f5a623] transition-all duration-300 ${
                      isActive(link.href) ? "w-full" : "w-0 group-hover:w-3/4"
                    }`}
                  />
                </a>
              ))}
            </nav>

            {/* Right side */}
            <div className="hidden lg:flex items-center gap-4">
              <a
                href="tel:1300000000"
                className="flex items-center gap-2 text-sm font-semibold text-white/90 hover:text-white transition-colors"
                aria-label="Call us: 1300 000 000"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                1300 000 000
              </a>
              <a
                href="#/contact"
                data-ocid="nav.primary_button"
                className="bg-[#f5a623] text-white px-6 py-2.5 rounded-full text-sm font-bold transition-all duration-300 hover:bg-[#e09510] hover:-translate-y-0.5 hover:shadow-lg"
              >
                Get Started
              </a>
            </div>

            {/* Mobile hamburger */}
            <button
              type="button"
              className="lg:hidden p-2 rounded-lg text-white hover:bg-white/15 transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
            >
              {mobileOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <div
          id="mobile-menu"
          className={`lg:hidden bg-[#0a4a4a] border-t border-white/10 overflow-hidden transition-all duration-300 ${
            mobileOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
          }`}
          aria-hidden={!mobileOpen}
        >
          <div className="container mx-auto px-4 py-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                data-ocid="nav.link"
                onClick={() => setMobileOpen(false)}
                className={`px-4 py-3 rounded-lg text-sm font-semibold transition-colors ${
                  isActive(link.href)
                    ? "bg-white/20 text-[#f5a623]"
                    : "text-white/90 hover:bg-white/10"
                }`}
              >
                {link.label}
              </a>
            ))}
            <div className="flex items-center gap-4 pt-3 border-t border-white/10 mt-2">
              <a
                href="tel:1300000000"
                className="flex items-center gap-2 text-sm font-semibold text-white/80"
              >
                <Phone className="w-4 h-4" />
                1300 000 000
              </a>
              <a
                href="#/contact"
                className="ml-auto bg-[#f5a623] text-white px-5 py-2 rounded-full text-sm font-bold"
              >
                Get Started
              </a>
            </div>
            <div className="flex items-center gap-3 pt-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/60 hover:text-white transition-colors"
                aria-label="Facebook"
              >
                <SiFacebook className="w-5 h-5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/60 hover:text-white transition-colors"
                aria-label="Instagram"
              >
                <SiInstagram className="w-5 h-5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/60 hover:text-white transition-colors"
                aria-label="LinkedIn"
              >
                <SiLinkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
