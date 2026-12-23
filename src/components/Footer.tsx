import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin, Twitter, Store, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { WHATSAPP_URL } from "@/lib/whatsapp";

const socialLinks = [
  { icon: Facebook, href: "https://www.facebook.com/luis.oliveira.9659", label: "Facebook" },
  { icon: Instagram, href: "https://www.instagram.com/luisoliveira_2020/", label: "Instagram" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/luis-oliveira-virtualview/", label: "LinkedIn" },
  { icon: Twitter, href: "https://x.com/LuisOliveira_rs", label: "Twitter" },
];

const quickLinks = [
  { name: "Home", href: "/#home" },
  { name: "Sobre Nós", href: "/sobre", isRoute: true },
  { name: "Serviços", href: "/servicos", isRoute: true },
  { name: "Tecnologia", href: "/#tecnologia" },
  { name: "Portfólio", href: "/#portfolio" },
  { name: "Beat Store", href: "https://mybeatstore.lovable.app/", isExternal: true, icon: Store },
  { name: "Playlist", href: "/playlist", isRoute: true },
];

const services = [
  "Web Design",
  "Desenvolvimento Web",
  "Branding",
  "Redes Sociais",
  "Marketing Digital",
  "E-commerce",
];

export const Footer = () => {
  return (
    <footer id="contato" className="relative overflow-hidden">
      {/* Main footer */}
      <div className="bg-card border-t border-border/50">
        <div className="container mx-auto px-6 py-16">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
            {/* Brand */}
            <div className="lg:col-span-1">
              <Link to="/" className="flex items-center gap-3 mb-6">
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
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                Transformamos ideias em soluções digitais criativas com Web Design inovador e tecnologia de ponta.
              </p>
              <div className="flex items-center gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-secondary/80 transition-all"
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-display font-semibold text-foreground mb-6">Links Rápidos</h4>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    {link.isExternal ? (
                      <a 
                        href={link.href} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="transition-colors text-sm flex items-center gap-1.5 text-muted-foreground hover:text-primary"
                      >
                        {link.icon && <link.icon className="w-3.5 h-3.5" />}
                        {link.name}
                      </a>
                    ) : link.isRoute ? (
                      <Link to={link.href} className="text-muted-foreground hover:text-primary transition-colors text-sm">
                        {link.name}
                      </Link>
                    ) : (
                      <a href={link.href} className="text-muted-foreground hover:text-primary transition-colors text-sm">
                        {link.name}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="font-display font-semibold text-foreground mb-6">Serviços</h4>
              <ul className="space-y-3">
                {services.map((service) => (
                  <li key={service}>
                    <span className="text-muted-foreground text-sm">{service}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-display font-semibold text-foreground mb-6">Contato</h4>
              <ul className="space-y-4">
                <li>
                  <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors text-sm">
                    <MessageCircle className="w-5 h-5 text-primary" />
                    Orçamento pelo WhatsApp
                  </a>
                </li>
                <li>
                  <a href="tel:+5551981772612" className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors text-sm">
                    <Phone className="w-5 h-5 text-primary" />
                    +55 51 981772612
                  </a>
                </li>
                <li>
                  <a href="mailto:suporte@luisoliveira.com.br" className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors text-sm">
                    <Mail className="w-5 h-5 text-primary" />
                    suporte@luisoliveira.com.br
                  </a>
                </li>
                <li>
                  <div className="flex items-start gap-3 text-muted-foreground text-sm">
                    <MapPin className="w-5 h-5 text-primary mt-0.5" />
                    <span>São Leopoldo · Vale do Sinos · Litoral — RS, Brasil</span>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="bg-background border-t border-border/50">
        <div className="container mx-auto px-6 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-muted-foreground text-sm">
              © {new Date().getFullYear()} Luis Oliveira Design Web. Todos os direitos reservados.
            </p>
            <div className="flex items-center gap-6 text-sm">
              <Link to="/privacidade" className="text-muted-foreground hover:text-primary transition-colors">
                Política de Privacidade
              </Link>
              <Link to="/termos" className="text-muted-foreground hover:text-primary transition-colors">
                Termos de Uso
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
