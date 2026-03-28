/*
 * DESIGN: Industrial Elegance
 * Process steps with numbered timeline, alternating image/text layout.
 * Gold accent numbers, dark cards, generated images.
 */
import { motion } from "framer-motion";
import { MessageSquare, Ruler, Hammer, CheckCircle } from "lucide-react";

const DESIGN_IMG =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663305012907/X5XkwtNKReinbcUmwT9KAF/process-design-iZ3y4rGH3E54LpioPADgy8.webp";
const WELDING_IMG =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663305012907/X5XkwtNKReinbcUmwT9KAF/welding-detail-9yvQqm2ej5ErYDderuhfjp.webp";
const CONSULT_IMG =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663305012907/X5XkwtNKReinbcUmwT9KAF/consultation-scene-7npyPoMtkdSXoghgdJsFDx.webp";

const steps = [
  {
    number: "01",
    title: "Bezpłatna konsultacja",
    description:
      "Spotykamy się lub rozmawiamy telefonicznie. Omawiamy Twoje potrzeby, analizujemy przestrzeń i doradzamy najlepsze rozwiązania materiałowe i konstrukcyjne.",
    icon: MessageSquare,
    image: CONSULT_IMG,
  },
  {
    number: "02",
    title: "Projekt i wycena",
    description:
      "Przygotowujemy indywidualny projekt z wizualizacjami 3D. Otrzymujesz precyzyjną wycenę bez ukrytych kosztów — wiesz dokładnie, za co płacisz.",
    icon: Ruler,
    image: DESIGN_IMG,
  },
  {
    number: "03",
    title: "Produkcja i montaż",
    description:
      "Konstrukcje powstają w naszym warsztacie pod pełną kontrolą jakości. Montaż realizujemy sprawnie i terminowo, z dbałością o każdy detal.",
    icon: Hammer,
    image: WELDING_IMG,
  },
  {
    number: "04",
    title: "Odbiór i gwarancja",
    description:
      "Po zakończeniu prac przeprowadzamy wspólny odbiór. Udzielamy pełnej gwarancji na konstrukcję i zapewniamy wsparcie serwisowe.",
    icon: CheckCircle,
    image: null,
  },
];

export default function ProcessSection() {
  return (
    <section id="proces" className="py-24 lg:py-32 relative">
      {/* Subtle background texture */}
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
              Jak pracujemy
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight">
            Od pomysłu do gotowej
            <br />
            <span className="text-gold italic">pergoli w 4 krokach</span>
          </h2>
        </motion.div>

        {/* Steps */}
        <div className="space-y-16 lg:space-y-24">
          {steps.map((step, i) => {
            const Icon = step.icon;
            const isEven = i % 2 === 0;

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center ${
                  !isEven ? "lg:direction-rtl" : ""
                }`}
              >
                {/* Text side */}
                <div className={`${!isEven ? "lg:order-2" : ""}`}>
                  <div className="relative">
                    <span className="font-display text-[5rem] lg:text-[7rem] font-bold leading-none text-gold/[0.07] absolute -top-6 -left-2 select-none">
                      {step.number}
                    </span>
                    <div className="relative">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 border border-gold/30 flex items-center justify-center">
                          <Icon className="text-gold" size={18} />
                        </div>
                        <span className="text-gold font-semibold tracking-widest text-sm uppercase">
                          Krok {step.number}
                        </span>
                      </div>
                      <h3 className="font-display text-2xl lg:text-3xl font-bold text-foreground mb-4">
                        {step.title}
                      </h3>
                      <p className="text-muted-foreground text-base lg:text-lg leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Image side */}
                <div className={`${!isEven ? "lg:order-1" : ""}`}>
                  {step.image ? (
                    <div className="relative group overflow-hidden">
                      <img
                        src={step.image}
                        alt={step.title}
                        className="w-full aspect-[4/3] object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 border border-gold/10" />
                      {/* Gold corner accents */}
                      <div className="absolute top-0 left-0 w-12 h-12 border-t-2 border-l-2 border-gold/40" />
                      <div className="absolute bottom-0 right-0 w-12 h-12 border-b-2 border-r-2 border-gold/40" />
                    </div>
                  ) : (
                    <div className="relative bg-card border border-border p-12 flex flex-col items-center justify-center aspect-[4/3]">
                      <CheckCircle className="text-gold mb-6" size={64} strokeWidth={1} />
                      <p className="font-display text-2xl font-semibold text-foreground text-center mb-2">
                        Gwarancja do 10 lat
                      </p>
                      <p className="text-muted-foreground text-center text-sm max-w-xs">
                        Każda pergola objęta jest pełną gwarancją i wsparciem serwisowym
                      </p>
                      {/* Gold corner accents */}
                      <div className="absolute top-0 left-0 w-12 h-12 border-t-2 border-l-2 border-gold/40" />
                      <div className="absolute bottom-0 right-0 w-12 h-12 border-b-2 border-r-2 border-gold/40" />
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
