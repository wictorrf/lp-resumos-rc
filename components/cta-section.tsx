import { ArrowRight, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"

export function CTASection() {
  return (
    <section id="contato" className="py-20 md:py-28 bg-foreground text-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          {/* Icon */}
          <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-8">
            <Mail className="h-8 w-8 text-primary" />
          </div>

          {/* Content */}
          <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6 text-balance">
            Pronto para Elevar seus Estudos?
          </h2>
          <p className="text-background/70 text-lg mb-10 max-w-xl mx-auto text-pretty">
            Tenha acesso imediato aos nossos resumos estratégicos e domine os 
            conceitos essenciais da prática clínica.
          </p>

          {/* CTA Button */}
          <Button 
            size="lg" 
            className="gap-2 text-base bg-primary hover:bg-primary/90"
          >
            Acessar Resumos Agora
            <ArrowRight className="h-4 w-4" />
          </Button>

          {/* Additional Info */}
          <p className="text-background/50 text-sm mt-8">
            Dúvidas? Entre em contato conosco pelo e-mail ou redes sociais.
          </p>
        </div>
      </div>
    </section>
  )
}
