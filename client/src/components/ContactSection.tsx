/*
 * DESIGN: Industrial Elegance
 * Contact form with dark card, gold accents.
 * Left: CTA text, Right: Form fields.
 */
import { motion } from "framer-motion";
import { useState } from "react";
import { Send, Phone, Mail, MapPin, CheckCircle } from "lucide-react";
import { toast } from "sonner";

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: "",
    area: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setSubmitted(true);
    toast.success("Dziękujemy! Twoje zapytanie zostało wysłane.");
  };

  return (
    <section id="kontakt" className="py-24 lg:py-32 relative">
      <div className="absolute inset-0 bg-[oklch(0.06_0.005_250)]" />

      <div className="container relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left: CTA text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="gold-line-left" />
              <span className="text-gold text-sm font-semibold tracking-[0.25em] uppercase">
                Kontakt
              </span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight mb-6">
              Zamów bezpłatną
              <br />
              <span className="text-gold italic">wycenę projektu</span>
            </h2>

            <p className="text-muted-foreground text-lg leading-relaxed mb-10 max-w-lg">
              Opisz swoją wizję, a my przygotujemy indywidualną wycenę
              dopasowaną do Twoich potrzeb. Bez zobowiązań — odpowiadamy
              w ciągu 24 godzin.
            </p>

            {/* Contact info */}
            <div className="space-y-5">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 border border-gold/20 flex items-center justify-center shrink-0">
                  <Phone className="text-gold" size={16} />
                </div>
                <div>
                  <p className="text-muted-foreground text-xs tracking-wider uppercase mb-0.5">
                    Telefon
                  </p>
                  <p className="text-foreground font-medium">+48 500 600 700</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-10 h-10 border border-gold/20 flex items-center justify-center shrink-0">
                  <Mail className="text-gold" size={16} />
                </div>
                <div>
                  <p className="text-muted-foreground text-xs tracking-wider uppercase mb-0.5">
                    Email
                  </p>
                  <p className="text-foreground font-medium">
                    kontakt@pergole-pro.pl
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-10 h-10 border border-gold/20 flex items-center justify-center shrink-0">
                  <MapPin className="text-gold" size={16} />
                </div>
                <div>
                  <p className="text-muted-foreground text-xs tracking-wider uppercase mb-0.5">
                    Lokalizacja
                  </p>
                  <p className="text-foreground font-medium">
                    Warszawa i okolice, cała Polska
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {submitted ? (
              <div className="bg-card border border-gold/20 p-12 flex flex-col items-center justify-center min-h-[500px]">
                <CheckCircle className="text-gold mb-6" size={56} strokeWidth={1.5} />
                <h3 className="font-display text-2xl font-bold text-foreground mb-3 text-center">
                  Dziękujemy za zapytanie!
                </h3>
                <p className="text-muted-foreground text-center max-w-sm">
                  Otrzymaliśmy Twoje zgłoszenie. Skontaktujemy się z Tobą w
                  ciągu 24 godzin z wstępną wyceną.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-card border border-border p-8 lg:p-10 space-y-6"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-semibold tracking-wider uppercase text-muted-foreground mb-2">
                      Imię i nazwisko *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full bg-secondary border border-border px-4 py-3 text-foreground text-sm focus:border-gold focus:outline-none transition-colors"
                      placeholder="Jan Kowalski"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold tracking-wider uppercase text-muted-foreground mb-2">
                      Telefon *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full bg-secondary border border-border px-4 py-3 text-foreground text-sm focus:border-gold focus:outline-none transition-colors"
                      placeholder="+48 500 000 000"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold tracking-wider uppercase text-muted-foreground mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-secondary border border-border px-4 py-3 text-foreground text-sm focus:border-gold focus:outline-none transition-colors"
                    placeholder="jan@email.pl"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-semibold tracking-wider uppercase text-muted-foreground mb-2">
                      Czym jesteś zainteresowany?
                    </label>
                    <select
                      name="projectType"
                      value={formData.projectType}
                      onChange={handleChange}
                      className="w-full bg-secondary border border-border px-4 py-3 text-foreground text-sm focus:border-gold focus:outline-none transition-colors appearance-none"
                    >
                      <option value="">Wybierz...</option>
                      <option value="pergola-alu">Pergola aluminiowa</option>
                      <option value="pergola-bio">Pergola bioklimatyczna</option>
                      <option value="konstrukcja-stalowa">Konstrukcja stalowa</option>
                      <option value="wiata">Wiata / zadaszenie</option>
                      <option value="inne">Inne</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold tracking-wider uppercase text-muted-foreground mb-2">
                      Przybliżona powierzchnia
                    </label>
                    <input
                      type="text"
                      name="area"
                      value={formData.area}
                      onChange={handleChange}
                      className="w-full bg-secondary border border-border px-4 py-3 text-foreground text-sm focus:border-gold focus:outline-none transition-colors"
                      placeholder="np. 25 m²"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold tracking-wider uppercase text-muted-foreground mb-2">
                    Opisz swoją wizję
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full bg-secondary border border-border px-4 py-3 text-foreground text-sm focus:border-gold focus:outline-none transition-colors resize-none"
                    placeholder="Opisz czego potrzebujesz — wymiary, lokalizacja, oczekiwania..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-3 px-8 py-4 bg-gold text-[oklch(0.08_0.005_250)] font-semibold tracking-wider uppercase text-sm hover:bg-gold-light transition-all duration-300 hover:shadow-[0_8px_30px_oklch(0.75_0.12_75/0.3)]"
                >
                  <Send size={16} />
                  Wyślij zapytanie
                </button>

                <p className="text-muted-foreground text-xs text-center">
                  Twoje dane są bezpieczne. Odpowiadamy w ciągu 24h.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
