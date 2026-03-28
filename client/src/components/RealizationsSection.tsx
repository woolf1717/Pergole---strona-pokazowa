/*
 * DESIGN: Industrial Elegance
 * Portfolio gallery with hover zoom effect, gold accent borders.
 * Uses client-provided images + generated images.
 */
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "Pergola aluminiowa z lamelami",
    category: "Aluminium",
    description: "Nowoczesna pergola z ruchomymi lamelami i zintegrowanym oświetleniem LED przy domu jednorodzinnym. Automatyczne sterowanie pilotem.",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663305012907/X5XkwtNKReinbcUmwT9KAF/pexels-artbovich-7587879_e6b3a9be.webp",
    area: "42 m²",
  },
  {
    title: "Pergola ogrodowa stalowa",
    category: "Stal",
    description: "Elegancka konstrukcja stalowa z zadaszeniem w ogrodzie prywatnym. Malowanie proszkowe w kolorze antracyt, idealna na letnie wieczory.",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663305012907/X5XkwtNKReinbcUmwT9KAF/3183_aca2ab3a.jpg",
    area: "28 m²",
  },
  {
    title: "Pergola basenowa premium",
    category: "Drewno & Stal",
    description: "Luksusowa pergola przy basenie z drewnianym dekingiem i stalową konstrukcją nośną. Realizacja dla obiektu hotelowego.",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663305012907/X5XkwtNKReinbcUmwT9KAF/3978_8cd53b0b.jpg",
    area: "65 m²",
  },
  {
    title: "Pergola tradycyjna drewniana",
    category: "Drewno",
    description: "Klasyczna pergola drewniana z ręcznie obrabianymi belkami i tradycyjnymi połączeniami. Naturalne piękno i trwałość na lata.",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663305012907/X5XkwtNKReinbcUmwT9KAF/2149359697_dd27bcfd.jpg",
    area: "36 m²",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function RealizationsSection() {
  return (
    <section id="realizacje" className="py-24 lg:py-32">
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
              Nasze realizacje
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight">
            Projekty, które mówią
            <br />
            <span className="text-gold italic">same za siebie</span>
          </h2>
          <p className="mt-4 text-muted-foreground text-lg max-w-2xl">
            Każda pergola to indywidualne podejście, precyzja wykonania i materiały najwyższej jakości. Zobacz wybrane realizacje dla naszych klientów.
          </p>
        </motion.div>

        {/* Projects grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
        >
          {projects.map((project, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              className="group relative overflow-hidden bg-card border border-border hover:border-gold/30 transition-all duration-500"
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.08_0.005_250)] via-transparent to-transparent opacity-60" />

                {/* Category badge */}
                <div className="absolute top-4 left-4 px-3 py-1 bg-[oklch(0.08_0.005_250/0.8)] backdrop-blur-sm border border-gold/20 text-gold text-xs font-semibold tracking-widest uppercase">
                  {project.category}
                </div>

                {/* Area badge */}
                <div className="absolute top-4 right-4 px-3 py-1 bg-[oklch(0.08_0.005_250/0.8)] backdrop-blur-sm border border-border text-foreground text-xs font-medium">
                  {project.area}
                </div>

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gold/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-gold/90 flex items-center justify-center transform scale-0 group-hover:scale-100 transition-transform duration-500 delay-100">
                    <ArrowUpRight className="text-[oklch(0.08_0.005_250)]" size={24} />
                  </div>
                </div>
              </div>

              {/* Info */}
              <div className="p-6">
                <h3 className="font-display text-xl font-semibold text-foreground mb-2 group-hover:text-gold transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {project.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
