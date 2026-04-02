import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Loader2 } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { SiFacebook, SiInstagram, SiLinkedin } from "react-icons/si";
import { toast } from "sonner";
import { useSubmitContactForm } from "../hooks/useQueries";

interface FormState {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

function validate(form: FormState): FormErrors {
  const errors: FormErrors = {};
  if (!form.name.trim()) errors.name = "Please enter your full name.";
  if (!form.email.trim()) errors.email = "Please enter your email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
    errors.email = "Please enter a valid email address.";
  if (!form.message.trim()) errors.message = "Please enter your message.";
  return errors;
}

const faqs = [
  {
    q: "What is the NDIS and am I eligible?",
    a: "The National Disability Insurance Scheme (NDIS) provides funding to Australians aged under 65 with a permanent or significant disability. Eligibility is assessed by the NDIA. Contact us and we can guide you through the access request process.",
  },
  {
    q: "How quickly can CarePath start supporting me?",
    a: "We aim to have your support plan in place and services commencing within 1–2 weeks of your initial consultation. In urgent situations, we can often begin within 48 hours.",
  },
  {
    q: "Can I change or pause my supports?",
    a: "Absolutely. Your support plan is flexible and can be adjusted at any time. Just contact your support coordinator and we'll work with you to make the right changes.",
  },
  {
    q: "Do you provide services in regional areas?",
    a: "Yes. We currently operate across New South Wales and Victoria, including regional and remote areas. Contact us to confirm service availability in your location.",
  },
  {
    q: "How do I access my NDIS funding for CarePath services?",
    a: "We accept NDIS self-managed, plan-managed, and agency-managed funding. Our team will work with your plan manager or directly with the NDIA to set up service agreements.",
  },
];

export default function ContactPage() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const { mutateAsync, isPending } = useSubmitContactForm();

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    try {
      await mutateAsync({
        id: crypto.randomUUID(),
        name: form.name,
        email: form.email,
        phone: form.phone || undefined,
        message: `Subject: ${form.subject}\n\n${form.message}`,
        timestamp: BigInt(Date.now()),
      });
      setSubmitted(true);
      toast.success("Message sent! We'll be in touch within 24 hours.");
    } catch {
      toast.error("Something went wrong. Please try calling us directly.");
    }
  };

  return (
    <div>
      {/* ─── HERO ─── */}
      <section
        className="relative flex items-center justify-center text-center overflow-hidden"
        style={{
          minHeight: "600px",
          backgroundImage:
            "url('/assets/generated/contact-hero-bg.dim_1920x700.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        aria-label="Contact hero"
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
              <span className="text-[#f5a623] font-medium">Contact Us</span>
            </nav>
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl text-white mb-5">
              Get in Touch
            </h1>
            <p className="text-white/80 text-lg sm:text-xl max-w-2xl mx-auto">
              We'd love to hear from you. Our team is ready to answer your
              questions and support your NDIS journey.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ─── CONTACT SPLIT ─── */}
      <section className="py-0">
        <div className="container mx-auto px-0 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 shadow-2xl overflow-hidden lg:rounded-2xl my-0 lg:my-16">
            {/* Left: dark teal panel */}
            <motion.div
              className="lg:col-span-2 bg-[#0a4a4a] p-10 lg:p-14 text-white"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-serif text-3xl lg:text-4xl mb-4">
                Contact Information
              </h2>
              <p className="text-white/70 mb-10 leading-relaxed">
                Reach out to us through any of the channels below. We aim to
                respond to all enquiries within 24 business hours.
              </p>

              <ul className="space-y-7 mb-10">
                {[
                  {
                    icon: "📍",
                    label: "Address",
                    value: "123 Support Street, Sydney NSW 2000",
                  },
                  {
                    icon: "📞",
                    label: "Phone",
                    value: "1300 000 000",
                    href: "tel:1300000000",
                  },
                  {
                    icon: "✉️",
                    label: "Email",
                    value: "info@carepath.com.au",
                    href: "mailto:info@carepath.com.au",
                  },
                  {
                    icon: "🕐",
                    label: "Hours",
                    value: "Mon–Fri: 8am–6pm | 24/7 Emergency",
                  },
                ].map((item) => (
                  <li key={item.label} className="flex items-start gap-4">
                    <span className="text-2xl mt-0.5">{item.icon}</span>
                    <div>
                      <p className="text-white/50 text-xs font-semibold tracking-widest uppercase mb-1">
                        {item.label}
                      </p>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="text-white hover:text-[#f5a623] transition-colors font-medium"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-white font-medium">{item.value}</p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>

              {/* Map placeholder */}
              <div className="w-full h-40 bg-white/10 rounded-xl flex items-center justify-center mb-8 border border-white/20">
                <span className="text-white/40 text-sm">🗺️ Map coming soon</span>
              </div>

              <div className="flex items-center gap-3">
                {[
                  {
                    Icon: SiFacebook,
                    label: "Facebook",
                    href: "https://facebook.com",
                  },
                  {
                    Icon: SiInstagram,
                    label: "Instagram",
                    href: "https://instagram.com",
                  },
                  {
                    Icon: SiLinkedin,
                    label: "LinkedIn",
                    href: "https://linkedin.com",
                  },
                ].map(({ Icon, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-white/60 hover:bg-[#f5a623] hover:text-white transition-all duration-200"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </motion.div>

            {/* Right: Form */}
            <motion.div
              className="lg:col-span-3 bg-white p-10 lg:p-14"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              {submitted ? (
                <div
                  className="flex flex-col items-center justify-center h-full text-center py-16"
                  data-ocid="contact.form.success_state"
                >
                  <div className="w-20 h-20 rounded-full bg-[#0d6e6e]/10 flex items-center justify-center text-4xl mb-6">
                    ✅
                  </div>
                  <h3 className="font-serif text-3xl text-gray-900 mb-4">
                    Message Sent!
                  </h3>
                  <p className="text-gray-500 mb-8 max-w-sm">
                    Thank you for reaching out. Our team will be in touch within
                    24 business hours.
                  </p>
                  <Button
                    onClick={() => setSubmitted(false)}
                    className="bg-[#0d6e6e] hover:bg-[#0a5a5a] text-white rounded-full px-8"
                  >
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <>
                  <h2 className="font-serif text-3xl lg:text-4xl text-gray-900 mb-2">
                    Send Us a Message
                  </h2>
                  <p className="text-gray-500 mb-8">
                    Fill in the form and we'll get back to you promptly.
                  </p>
                  <form
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-5"
                    data-ocid="contact.form.panel"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <Label
                          htmlFor="contact-name"
                          className="text-sm font-semibold text-gray-700 mb-1.5 block"
                        >
                          Full Name <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="contact-name"
                          value={form.name}
                          onChange={(e) => handleChange("name", e.target.value)}
                          placeholder="Your full name"
                          aria-required="true"
                          aria-describedby={
                            errors.name ? "name-error" : undefined
                          }
                          className={`rounded-xl border-gray-200 focus:border-[#0d6e6e] focus:ring-[#0d6e6e] ${errors.name ? "border-red-400" : ""}`}
                          data-ocid="contact.input"
                        />
                        {errors.name && (
                          <p
                            id="name-error"
                            className="text-red-500 text-xs mt-1"
                            data-ocid="contact.form.error_state"
                            role="alert"
                          >
                            {errors.name}
                          </p>
                        )}
                      </div>
                      <div>
                        <Label
                          htmlFor="contact-email"
                          className="text-sm font-semibold text-gray-700 mb-1.5 block"
                        >
                          Email Address <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          id="contact-email"
                          type="email"
                          value={form.email}
                          onChange={(e) =>
                            handleChange("email", e.target.value)
                          }
                          placeholder="your@email.com"
                          aria-required="true"
                          aria-describedby={
                            errors.email ? "email-error" : undefined
                          }
                          className={`rounded-xl border-gray-200 focus:border-[#0d6e6e] focus:ring-[#0d6e6e] ${errors.email ? "border-red-400" : ""}`}
                          data-ocid="contact.input"
                        />
                        {errors.email && (
                          <p
                            id="email-error"
                            className="text-red-500 text-xs mt-1"
                            data-ocid="contact.form.error_state"
                            role="alert"
                          >
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <Label
                          htmlFor="contact-phone"
                          className="text-sm font-semibold text-gray-700 mb-1.5 block"
                        >
                          Phone Number
                        </Label>
                        <Input
                          id="contact-phone"
                          type="tel"
                          value={form.phone}
                          onChange={(e) =>
                            handleChange("phone", e.target.value)
                          }
                          placeholder="(Optional)"
                          className="rounded-xl border-gray-200 focus:border-[#0d6e6e] focus:ring-[#0d6e6e]"
                          data-ocid="contact.input"
                        />
                      </div>
                      <div>
                        <Label
                          htmlFor="contact-subject"
                          className="text-sm font-semibold text-gray-700 mb-1.5 block"
                        >
                          Subject
                        </Label>
                        <Input
                          id="contact-subject"
                          value={form.subject}
                          onChange={(e) =>
                            handleChange("subject", e.target.value)
                          }
                          placeholder="How can we help?"
                          className="rounded-xl border-gray-200 focus:border-[#0d6e6e] focus:ring-[#0d6e6e]"
                          data-ocid="contact.input"
                        />
                      </div>
                    </div>
                    <div>
                      <Label
                        htmlFor="contact-message"
                        className="text-sm font-semibold text-gray-700 mb-1.5 block"
                      >
                        Message <span className="text-red-500">*</span>
                      </Label>
                      <Textarea
                        id="contact-message"
                        value={form.message}
                        onChange={(e) =>
                          handleChange("message", e.target.value)
                        }
                        placeholder="Tell us about yourself and how we can support you..."
                        rows={5}
                        aria-required="true"
                        aria-describedby={
                          errors.message ? "message-error" : undefined
                        }
                        className={`rounded-xl border-gray-200 focus:border-[#0d6e6e] focus:ring-[#0d6e6e] resize-none ${errors.message ? "border-red-400" : ""}`}
                        data-ocid="contact.textarea"
                      />
                      {errors.message && (
                        <p
                          id="message-error"
                          className="text-red-500 text-xs mt-1"
                          data-ocid="contact.form.error_state"
                          role="alert"
                        >
                          {errors.message}
                        </p>
                      )}
                    </div>
                    <Button
                      type="submit"
                      disabled={isPending}
                      className="w-full bg-[#0d6e6e] hover:bg-[#0a5a5a] text-white rounded-full py-6 font-bold text-base transition-all duration-300 hover:shadow-lg disabled:opacity-60"
                      data-ocid="contact.form.submit_button"
                    >
                      {isPending ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />{" "}
                          Sending...
                        </>
                      ) : (
                        "Send Message →"
                      )}
                    </Button>
                  </form>
                </>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── FAQ ACCORDION ─── */}
      <section className="py-20 lg:py-28 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-[#0d6e6e] font-semibold text-sm tracking-widest uppercase">
              FAQs
            </span>
            <h2 className="font-serif text-4xl lg:text-5xl text-gray-900 mt-2 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-gray-500">
              Can't find what you're looking for? Call us on 1300 000 000.
            </p>
          </motion.div>
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, faqIdx) => (
              <AccordionItem
                key={faq.q}
                value={`faq-${faqIdx}`}
                className="bg-white border border-gray-100 rounded-2xl px-6 shadow-sm"
                data-ocid={`contact.faq.item.${faqIdx + 1}`}
              >
                <AccordionTrigger className="text-left font-semibold text-gray-900 hover:text-[#0d6e6e] py-5 [&>svg]:text-[#0d6e6e]">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 leading-relaxed pb-5">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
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
            Not Sure Where to Start?
          </h2>
          <p className="text-white/70 text-lg max-w-xl mx-auto mb-8">
            Our friendly team will guide you through every step of the NDIS
            process. Call now for a free consultation.
          </p>
          <a
            href="tel:1300000000"
            data-ocid="contact.cta.primary_button"
            className="inline-block bg-[#f5a623] text-white px-12 py-4 rounded-full font-bold text-base hover:bg-[#e09510] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            📞 Call 1300 000 000
          </a>
        </motion.div>
      </section>
    </div>
  );
}
