import { useState, useEffect } from "react";
import { Menu, X, Phone, Mail, Music, Store, Bitcoin, Video } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Link, useLocation } from "react-router-dom";

const navLinks = [
  { name: "Home", href: "/#home" },
  { name: "Sobre", href: "/sobre", isRoute: true },
  { name: "Serviços", href: "/servicos", isRoute: true },
  { name: "Tecnologia", href: "/#tecnologia" },
  { name: "Portfólio", href: "/#portfolio" },
  { name: "Blog", href: "/#blog" },
  { name: "Beat Store", href: "https://mybeatstore.lovable.app/", isExternal: true },
  { name: "CryptoHub", href: "https://crypto-atlas-lab.lovable.app/", isExternal: true, isHighlighted: true },
  { name: "Contato", href: "/#contato" },
  { name: "Videoconferência", href: "https://gobrunch.com/wmpxbn", isExternal: true },
];

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false);
    if (location.pathname !== "/" && href.startsWith("/#")) {
      window.location.href = href;
    }
  };

  return (
    <>
      {/* Top bar */}
      <div className="hidden md:block bg-secondary/50 border-b border-border/50">
        <div className="container mx-auto px-6 py-2 flex justify-between items-center text-sm">
          <div className="flex items-center gap-6">
            <a href="tel:+5551981772612" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
              <Phone className="w-4 h-4" />
              +55 51 981772612
            </a>
            <a href="mailto:suporte@luisoliveira.com.br" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
              <Mail className="w-4 h-4" />
              suporte@luisoliveira.com.br
            </a>
          </div>
          <span className="text-primary font-medium">Suporte 24h / 7 dias</span>
        </div>
      </div>

      {/* Main header */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-background/80 backdrop-blur-xl border-b border-border/50 shadow-lg shadow-background/50"
            : "bg-transparent"
        }`}
      >
        <div className="container mx-auto px-6 py-4">
          <nav className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center font-display font-bold text-primary-foreground text-lg">
                LO
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-foreground text-lg leading-tight">
                  Luis Oliveira
                </span>
                <span className="text-xs text-primary">Design Web</span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                link.isExternal ? (
                  <a
                    key={link.name}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`transition-colors font-medium relative group flex items-center gap-1 ${
                      link.isHighlighted 
                        ? "text-amber-400 hover:text-amber-300 font-bold" 
                        : "text-muted-foreground hover:text-primary"
                    }`}
                  >
                    {link.isHighlighted ? <Bitcoin className="w-4 h-4" /> : <Store className="w-4 h-4" />}
                    {link.name}
                    <span className={`absolute -bottom-1 left-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full ${
                      link.isHighlighted ? "bg-amber-400" : "bg-primary"
                    }`} />
                  </a>
                ) : link.isRoute ? (
                  <Link
                    key={link.name}
                    to={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors font-medium relative group"
                  >
                    {link.name}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
                  </Link>
                ) : (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => handleNavClick(link.href)}
                    className="text-muted-foreground hover:text-primary transition-colors font-medium relative group"
                  >
                    {link.name}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
                  </a>
                )
              ))}
              <Link
                to="/playlist"
                className="text-muted-foreground hover:text-primary transition-colors font-medium relative group flex items-center gap-1"
              >
                <Music className="w-4 h-4" />
                Playlist
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
              </Link>
            </div>

            {/* CTA Button & Theme Toggle */}
            <div className="hidden lg:flex items-center gap-3">
              <ThemeToggle />
              <Button variant="glow" size="lg" asChild>
                <a href="https://wa.me/5551981772612" target="_blank" rel="noopener noreferrer">
                  Fale Conosco
                </a>
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <div className="lg:hidden flex items-center gap-2">
              <ThemeToggle />
              <button
                className="text-foreground p-2"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </nav>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-card/95 backdrop-blur-xl border-t border-border">
            <div className="container mx-auto px-6 py-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                link.isExternal ? (
                  <a
                    key={link.name}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`transition-colors font-medium py-2 flex items-center gap-2 ${
                      link.isHighlighted 
                        ? "text-amber-400 hover:text-amber-300 font-bold" 
                        : "text-foreground hover:text-primary"
                    }`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.isHighlighted ? <Bitcoin className="w-4 h-4" /> : <Store className="w-4 h-4" />}
                    {link.name}
                  </a>
                ) : link.isRoute ? (
                  <Link
                    key={link.name}
                    to={link.href}
                    className="text-foreground hover:text-primary transition-colors font-medium py-2"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                ) : (
                  <a
                    key={link.name}
                    href={link.href}
                    className="text-foreground hover:text-primary transition-colors font-medium py-2"
                    onClick={() => handleNavClick(link.href)}
                  >
                    {link.name}
                  </a>
                )
              ))}
              <Link
                to="/playlist"
                className="text-foreground hover:text-primary transition-colors font-medium py-2 flex items-center gap-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <Music className="w-4 h-4" />
                Playlist
              </Link>
              <Button variant="glow" size="lg" className="mt-4" asChild>
                <a href="https://wa.me/5551981772612" target="_blank" rel="noopener noreferrer">
                  Fale Conosco
                </a>
              </Button>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
