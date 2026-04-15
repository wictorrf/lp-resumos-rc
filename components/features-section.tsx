import { CheckCircle2, Download, Clock, Target, BookMarked, FileText } from "lucide-react"

const features = [
  {
    icon: Target,
    title: "Foco na Prática",
    description: "Conteúdo direcionado para aplicação clínica real, não apenas teoria.",
  },
  {
    icon: FileText,
    title: "Resumos Objetivos",
    description: "Informações essenciais de forma clara e organizada para fácil revisão.",
  },
  {
    icon: Download,
    title: "Download Instantâneo",
    description: "Acesse seus materiais em PDF imediatamente após a compra.",
  },
  {
    icon: Clock,
    title: "Estude em Qualquer Lugar",
    description: "Materiais otimizados para leitura em dispositivos móveis e tablets.",
  },
  {
    icon: BookMarked,
    title: "Referências Atualizadas",
    description: "Conteúdo baseado em literatura médica recente e diretrizes atuais.",
  },
  {
    icon: CheckCircle2,
    title: "Revisão Rápida",
    description: "Perfeito para revisar antes de plantões, provas ou atendimentos.",
  },
]

export function FeaturesSection() {
  return (
    <section id="sobre" className="py-20 md:py-28">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-primary font-medium text-sm uppercase tracking-wider">
            Por que escolher
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mt-3 mb-4 text-balance">
            Diferenciais dos Resumos
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-pretty">
            Nossos materiais são criados pensando em você que precisa de conteúdo 
            prático e objetivo para sua rotina médica.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="flex gap-4 p-6 rounded-xl bg-card border border-border hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300"
            >
              <div className="shrink-0">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
