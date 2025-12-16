import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Shield, FileText } from "lucide-react";

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20">
        {/* Hero */}
        <section className="py-16 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />
          <div className="container mx-auto px-6 relative z-10">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="font-display font-bold text-3xl md:text-4xl">Política de Privacidade</h1>
                <p className="text-muted-foreground">Última atualização: Dezembro de 2024</p>
              </div>
            </div>
          </div>
        </section>

        {/* Content */}
        <section className="py-12">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto prose prose-lg dark:prose-invert">
              <div className="space-y-8">
                <div className="p-6 rounded-2xl bg-card border border-border">
                  <h2 className="font-display font-bold text-xl mb-4 text-foreground">1. Introdução</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    A Luis Oliveira Design Web ("nós", "nosso" ou "empresa") está comprometida em proteger a privacidade de nossos clientes e visitantes do site. Esta Política de Privacidade explica como coletamos, usamos, divulgamos e protegemos suas informações pessoais.
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-card border border-border">
                  <h2 className="font-display font-bold text-xl mb-4 text-foreground">2. Informações que Coletamos</h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">Podemos coletar as seguintes informações:</p>
                  <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                    <li>Nome completo e informações de contato (e-mail, telefone)</li>
                    <li>Informações sobre sua empresa ou negócio</li>
                    <li>Dados de navegação e cookies</li>
                    <li>Informações fornecidas em formulários de contato</li>
                    <li>Histórico de comunicações conosco</li>
                  </ul>
                </div>

                <div className="p-6 rounded-2xl bg-card border border-border">
                  <h2 className="font-display font-bold text-xl mb-4 text-foreground">3. Como Usamos Suas Informações</h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">Utilizamos suas informações para:</p>
                  <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                    <li>Fornecer e melhorar nossos serviços</li>
                    <li>Responder a consultas e solicitações</li>
                    <li>Enviar informações sobre nossos serviços (com seu consentimento)</li>
                    <li>Cumprir obrigações legais</li>
                    <li>Personalizar sua experiência em nosso site</li>
                  </ul>
                </div>

                <div className="p-6 rounded-2xl bg-card border border-border">
                  <h2 className="font-display font-bold text-xl mb-4 text-foreground">4. Compartilhamento de Dados</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Não vendemos, alugamos ou compartilhamos suas informações pessoais com terceiros para fins de marketing. Podemos compartilhar dados apenas com prestadores de serviços essenciais para nossa operação, sempre sob acordos de confidencialidade.
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-card border border-border">
                  <h2 className="font-display font-bold text-xl mb-4 text-foreground">5. Segurança dos Dados</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Implementamos medidas de segurança técnicas e organizacionais apropriadas para proteger suas informações pessoais contra acesso não autorizado, alteração, divulgação ou destruição.
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-card border border-border">
                  <h2 className="font-display font-bold text-xl mb-4 text-foreground">6. Seus Direitos (LGPD)</h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">De acordo com a Lei Geral de Proteção de Dados (LGPD), você tem direito a:</p>
                  <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                    <li>Acessar seus dados pessoais</li>
                    <li>Corrigir dados incompletos ou desatualizados</li>
                    <li>Solicitar a exclusão de seus dados</li>
                    <li>Revogar o consentimento a qualquer momento</li>
                    <li>Solicitar a portabilidade dos dados</li>
                  </ul>
                </div>

                <div className="p-6 rounded-2xl bg-card border border-border">
                  <h2 className="font-display font-bold text-xl mb-4 text-foreground">7. Contato</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Para exercer seus direitos ou esclarecer dúvidas sobre esta política, entre em contato:
                  </p>
                  <div className="mt-4 space-y-2">
                    <p className="text-foreground"><strong>E-mail:</strong> suporte@luisoliveira.com.br</p>
                    <p className="text-foreground"><strong>WhatsApp:</strong> +55 51 981772612</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default PrivacyPolicy;
