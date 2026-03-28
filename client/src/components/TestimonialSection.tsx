/*
 * DESIGN: Industrial Elegance
 * Social proof section with stats and a key testimonial.
 * Gold numbers, dark background, clean layout.
 */
import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Star } from "lucide-react";

const stats = [
  { value: 150, suffix: "+", label: "Zrealizowanych projektów" },
  { value: 12, suffix: " lat", label: "Doświadczenia w branży" },
  { value: 98, suffix: "%", label: "Zadowolonych klientów" },
  { value: 5, suffix: " lat", label: "Gwarancji minimum" },
];

function AnimatedCounter({
  value,
  suffix,
}: {
  value: number;
  suffix: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 2000;
    const step = Math.ceil(value / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);
    return () => clearInterval(timer);
  }, [isInView, value]);

  return (
    <span ref={ref} className="font-display text-4xl lg:text-5xl font-bold text-gold">
      {count}
      {suffix}
    </span>
  );
}

export default function TestimonialSection() {
  return (
    <section className="py-24 lg:py-32">
      <div className="container">
        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-20 lg:mb-28"
        >
          {stats.map((stat, i) => (
            <div key={i} className="text-center lg:text-left">
              <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              <p className="text-muted-foreground text-sm mt-2 tracking-wide">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>

        {/* Divider */}
        <div className="gold-line mb-20 lg:mb-28" />

        {/* Testimonial */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center"
        >
          <div className="flex justify-center gap-1 mb-6">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="text-gold fill-gold" size={20} />
            ))}
          </div>

          <blockquote className="font-display text-2xl lg:text-3xl font-medium text-foreground leading-relaxed italic mb-8">
            &ldquo;Od pierwszego kontaktu wiedziałem, że trafiłem na profesjonalistów.
            Pergola bioklimatyczna, którą zamontowali na naszym tarasie, to zupełnie
            inny poziom komfortu. Projekt dopracowany w każdym detalu, montaż
            sprawny i terminowy. Sąsiedzi pytają, kto to robił — polecam
            z czystym sumieniem.&rdquo;
          </blockquote>

          <div>
            <p className="text-gold font-semibold tracking-wide">
              Marek Wiśniewski
            </p>
            <p className="text-muted-foreground text-sm mt-1">
              Właściciel domu, Konstancin-Jeziorna
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
