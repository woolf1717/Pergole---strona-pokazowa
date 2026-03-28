/*
 * DESIGN: Industrial Elegance
 * Capabilities grid with icon cards, gold borders on hover.
 * Dark cards on darker background.
 */
import { motion } from "framer-motion";
import {
  Layers,
  Shield,
  Paintbrush,
  Lightbulb,
  Maximize,
  Thermometer,
} from "lucide-react";

const capabilities = [
  {
    icon: Layers,
    title: "Pergole aluminiowe",
    description:
      "Lekkie, trwałe i odporne na korozję. Lamele ruchome, stałe lub bioklimatyczne. Idealne na tarasy, ogrody i obiekty komercyjne.",
  },
  {
    icon: Shield,
    title: "Konstrukcje stalowe",
    description:
      "Solidne konstrukcje nośne, wiaty, zadaszenia i elementy architektoniczne ze stali konstrukcyjnej z malowaniem proszkowym.",
  },
  {
    icon: Paintbrush,
    title: "Wykończenia premium",
    description:
      "Malowanie proszkowe w dowolnym kolorze RAL, anodowanie aluminium, okładziny drewniane i kompozytowe na zamówienie.",
  },
  {
    icon: Lightbulb,
    title: "Oświetlenie LED",
    description:
      "Zintegrowane systemy oświetleniowe LED — listwy, spoty, oświetlenie nastrojowe. Sterowanie pilotem lub smartfonem.",
  },
  {
    icon: Maximize,
    title: "Projekty na wymiar",
    description:
      "Każda pergola projektowana indywidualnie. Niestandardowe wymiary, kształty i rozwiązania dopasowane do Twojej przestrzeni.",
  },
  {
    icon: Thermometer,
    title: "Systemy bioklimatyczne",
    description:
      "Pergole z regulowanymi lamelami zapewniające kontrolę nasłonecznienia, wentylacji i ochronę przed deszczem.",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function CapabilitiesSection() {
  return (
    <section id="mozliwosci" className="py-24 lg:py-32">
      <div className="container">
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
              Nasza oferta
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight">
            Kompleksowe rozwiązania
            <br />
            <span className="text-gold italic">dla Twojego domu i firmy</span>
          </h2>
          <p className="mt-4 text-muted-foreground text-lg max-w-2xl">
            Od projektu po montaż — oferujemy pełen zakres usług w dziedzinie
            pergoli i konstrukcji stalowych. Każdy element dopracowany w
            najdrobniejszym detalu.
          </p>
        </motion.div>

        {/* Capabilities grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {capabilities.map((cap, i) => {
            const Icon = cap.icon;
            return (
              <motion.div
                key={i}
                variants={itemVariants}
                className="group relative p-8 bg-card border border-border hover:border-gold/30 transition-all duration-500"
              >
                {/* Gold top border on hover */}
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gold scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

                <div className="w-12 h-12 border border-gold/20 flex items-center justify-center mb-6 group-hover:border-gold/50 group-hover:bg-gold/5 transition-all duration-300">
                  <Icon className="text-gold" size={22} />
                </div>

                <h3 className="font-display text-xl font-semibold text-foreground mb-3 group-hover:text-gold transition-colors duration-300">
                  {cap.title}
                </h3>

                <p className="text-muted-foreground text-sm leading-relaxed">
                  {cap.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
