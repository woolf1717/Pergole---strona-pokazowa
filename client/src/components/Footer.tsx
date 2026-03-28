/*
 * DESIGN: Industrial Elegance
 * Minimal footer with gold accents, dark bg.
 */

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 border-t border-border">
      <div className="container">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 border-2 border-gold flex items-center justify-center">
              <div className="w-2 h-2 bg-gold" />
            </div>
            <span className="font-display text-sm font-semibold tracking-wide text-foreground">
              PERGOLE<span className="text-gold">&</span>KONSTRUKCJE
            </span>
          </div>

          {/* Links */}
          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <a href="#realizacje" className="hover:text-gold transition-colors">
              Realizacje
            </a>
            <a href="#proces" className="hover:text-gold transition-colors">
              Proces
            </a>
            <a href="#mozliwosci" className="hover:text-gold transition-colors">
              Możliwości
            </a>
            <a href="#wyceny" className="hover:text-gold transition-colors">
              Wyceny
            </a>
            <a href="#kontakt" className="hover:text-gold transition-colors">
              Kontakt
            </a>
          </div>

          {/* Copyright */}
          <p className="text-xs text-muted-foreground">
            &copy; {currentYear} Pergole & Konstrukcje. Wszelkie prawa
            zastrzeżone.
          </p>
        </div>
      </div>
    </footer>
  );
}
