import { ArrowRight, BookOpen, Stethoscope } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden py-20 md:py-32">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-8">
            <Stethoscope className="h-4 w-4" />
            <span>Focado na Prática Clínica</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-foreground mb-6 leading-tight text-balance">
            Resumos{" "}
            <span className="text-primary italic">Estratégicos</span>
          </h1>

          {/* Subheading */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed text-pretty">
            Materiais criados para facilitar o entendimento e apoiar o seu raciocínio 
            nos estudos e nos atendimentos. Domine os conceitos essenciais da medicina 
            com resumos objetivos e práticos.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" className="gap-2 text-base">
              <BookOpen className="h-5 w-5" />
              Ver Todos os Resumos
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="lg" className="text-base">
              Saiba Mais
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 mt-16 pt-12 border-t border-border max-w-2xl mx-auto">
            <div>
              <div className="text-3xl md:text-4xl font-bold text-foreground">3+</div>
              <div className="text-sm text-muted-foreground mt-1">Resumos Disponíveis</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-foreground">100%</div>
              <div className="text-sm text-muted-foreground mt-1">Foco Prático</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-foreground">PDF</div>
              <div className="text-sm text-muted-foreground mt-1">Download Instantâneo</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
