import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FileText } from "lucide-react";

const TermsOfUse = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20">
        {/* Hero */}
        <section className="py-16 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-accent/5 to-transparent" />
          <div className="container mx-auto px-6 relative z-10">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-accent to-primary flex items-center justify-center">
                <FileText className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="font-display font-bold text-3xl md:text-4xl">Termos de Uso</h1>
                <p className="text-muted-foreground">Última atualização: Dezembro de 2024</p>
              </div>
            </div>
          </div>
        </section>

        {/* Content */}
        <section className="py-12">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto">
              <div className="space-y-8">
                <div className="p-6 rounded-2xl bg-card border border-border">
                  <h2 className="font-display font-bold text-xl mb-4 text-foreground">1. Aceitação dos Termos</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Ao acessar e utilizar os serviços da Luis Oliveira Design Web, você concorda com estes Termos de Uso. Se você não concordar com qualquer parte destes termos, não deverá utilizar nossos serviços.
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-card border border-border">
                  <h2 className="font-display font-bold text-xl mb-4 text-foreground">2. Descrição dos Serviços</h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">Oferecemos os seguintes serviços:</p>
                  <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                    <li>Criação e desenvolvimento de websites</li>
                    <li>Design de e-commerce e lojas virtuais</li>
                    <li>Branding e identidade visual</li>
                    <li>Gestão de redes sociais</li>
                    <li>Marketing digital e campanhas publicitárias</li>
                    <li>Manutenção e suporte técnico</li>
                  </ul>
                </div>

                <div className="p-6 rounded-2xl bg-card border border-border">
                  <h2 className="font-display font-bold text-xl mb-4 text-foreground">3. Propriedade Intelectual</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Todo o conteúdo desenvolvido por nossa equipe, incluindo designs, códigos, textos e imagens criados especificamente para o projeto, será de propriedade do cliente após a quitação total do serviço. Recursos de terceiros (como templates, plugins e imagens de banco) permanecem sob suas respectivas licenças.
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-card border border-border">
                  <h2 className="font-display font-bold text-xl mb-4 text-foreground">4. Pagamento e Cancelamento</h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">Condições de pagamento:</p>
                  <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                    <li>50% na aprovação do projeto e 50% na entrega</li>
                    <li>Parcelamento em até 12x no cartão de crédito</li>
                    <li>Cancelamentos devem ser solicitados por escrito</li>
                    <li>Valores já pagos por trabalho realizado não são reembolsáveis</li>
                  </ul>
                </div>

                <div className="p-6 rounded-2xl bg-card border border-border">
                  <h2 className="font-display font-bold text-xl mb-4 text-foreground">5. Prazos e Entregas</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Os prazos são definidos no início de cada projeto e dependem da aprovação do cliente em cada etapa. Atrasos causados por demora nas aprovações ou fornecimento de materiais pelo cliente podem estender o prazo final de entrega.
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-card border border-border">
                  <h2 className="font-display font-bold text-xl mb-4 text-foreground">6. Suporte e Manutenção</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Oferecemos 30 dias de suporte gratuito após a entrega do projeto. Após este período, o cliente pode optar por planos de manutenção mensal que incluem atualizações, backups e suporte técnico contínuo.
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-card border border-border">
                  <h2 className="font-display font-bold text-xl mb-4 text-foreground">7. Limitação de Responsabilidade</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Não nos responsabilizamos por perdas ou danos indiretos decorrentes do uso de nossos serviços. Nossa responsabilidade máxima está limitada ao valor pago pelo serviço específico em questão.
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-card border border-border">
                  <h2 className="font-display font-bold text-xl mb-4 text-foreground">8. Alterações nos Termos</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Reservamo-nos o direito de modificar estes termos a qualquer momento. Alterações significativas serão comunicadas aos clientes ativos. O uso continuado de nossos serviços após as alterações constitui aceitação dos novos termos.
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-card border border-border">
                  <h2 className="font-display font-bold text-xl mb-4 text-foreground">9. Foro e Legislação</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Estes termos são regidos pela legislação brasileira. Qualquer disputa será resolvida no foro da comarca de Porto Alegre/RS.
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-card border border-border">
                  <h2 className="font-display font-bold text-xl mb-4 text-foreground">10. Contato</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Para dúvidas sobre estes termos, entre em contato:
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

export default TermsOfUse;
