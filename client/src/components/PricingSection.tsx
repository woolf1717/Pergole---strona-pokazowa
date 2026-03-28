/*
 * DESIGN: Industrial Elegance
 * Example pricing cards with gold accents.
 * Dark cards, clear hierarchy, CTA at bottom.
 */
import { motion } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";

const pricingExamples = [
  {
    name: "Pergola Aluminiowa",
    subtitle: "Konstrukcja bazowa",
    priceRange: "od 18 000 zł",
    area: "do 20 m²",
    features: [
      "Profile aluminiowe premium",
      "Malowanie proszkowe RAL",
      "Stałe lamele lub dach pełny",
      "Montaż w cenie",
      "Gwarancja 5 lat",
    ],
    highlighted: false,
  },
  {
    name: "Pergola Bioklimatyczna",
    subtitle: "Najczęściej wybierana",
    priceRange: "od 35 000 zł",
    area: "do 30 m²",
    features: [
      "Ruchome lamele z pilotem",
      "Zintegrowane oświetlenie LED",
      "System odprowadzania wody",
      "Czujnik deszczu i wiatru",
      "Sterowanie smartfonem",
      "Gwarancja 10 lat",
    ],
    highlighted: true,
  },
  {
    name: "Konstrukcja Stalowa",
    subtitle: "Indywidualny projekt",
    priceRange: "od 25 000 zł",
    area: "wycena indywidualna",
    features: [
      "Stal konstrukcyjna S235/S355",
      "Projekt i wizualizacja 3D",
      "Malowanie proszkowe",
      "Niestandardowe wymiary",
      "Montaż i transport",
      "Gwarancja 10 lat",
    ],
    highlighted: false,
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function PricingSection() {
  return (
    <section id="wyceny" className="py-24 lg:py-32 relative">
      <div className="absolute inset-0 bg-[oklch(0.06_0.005_250)]" />

      <div className="container relative">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 lg:mb-20"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="gold-line-left" />
            <span className="text-gold text-sm font-semibold tracking-[0.25em] uppercase">
              Cennik orientacyjny
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight">
            Transparentne ceny,
            <br />
            <span className="text-gold italic">bez ukrytych kosztów</span>
          </h2>
          <p className="mt-4 text-muted-foreground text-lg max-w-2xl">
            Poniżej znajdziesz orientacyjne zakresy cenowe naszych pergoli
            i konstrukcji. Każdy projekt wyceniamy indywidualnie — skontaktuj
            się po dokładną ofertę.
          </p>
        </motion.div>

        {/* Pricing cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8"
        >
          {pricingExamples.map((plan, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              className={`relative flex flex-col p-8 border transition-all duration-500 ${
                plan.highlighted
                  ? "bg-card border-gold/40 shadow-[0_0_40px_oklch(0.75_0.12_75/0.08)]"
                  : "bg-card border-border hover:border-gold/20"
              }`}
            >
              {/* Highlighted badge */}
              {plan.highlighted && (
                <div className="absolute -top-3 left-8 px-4 py-1 bg-gold text-[oklch(0.08_0.005_250)] text-xs font-bold tracking-widest uppercase">
                  Najczęściej wybierana
                </div>
              )}

              {/* Header */}
              <div className="mb-6">
                <p className="text-muted-foreground text-sm tracking-wider uppercase mb-1">
                  {plan.subtitle}
                </p>
                <h3 className="font-display text-2xl font-bold text-foreground">
                  {plan.name}
                </h3>
              </div>

              {/* Price */}
              <div className="mb-6 pb-6 border-b border-border">
                <p className="font-display text-3xl lg:text-4xl font-bold text-gold">
                  {plan.priceRange}
                </p>
                <p className="text-muted-foreground text-sm mt-1">{plan.area}</p>
              </div>

              {/* Features */}
              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((feature, j) => (
                  <li key={j} className="flex items-start gap-3">
                    <Check className="text-gold mt-0.5 shrink-0" size={16} />
                    <span className="text-foreground text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <a
                href="#kontakt"
                className={`flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold tracking-wider uppercase transition-all duration-300 ${
                  plan.highlighted
                    ? "bg-gold text-[oklch(0.08_0.005_250)] hover:bg-gold-light"
                    : "border border-gold/30 text-gold hover:border-gold hover:bg-gold/5"
                }`}
              >
                Zamów wycenę
                <ArrowRight size={16} />
              </a>
            </motion.div>
          ))}
        </motion.div>

        {/* Disclaimer */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center text-muted-foreground text-sm mt-10"
        >
          * Ceny orientacyjne netto. Ostateczna wycena zależy od wymiarów,
          materiałów i zakresu prac.
        </motion.p>
      </div>
    </section>
  );
}
