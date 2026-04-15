"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { ArrowRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Carousel,
  type CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { cn } from "@/lib/utils"

type PreviewItem = {
  src?: string
  label: string
}

type Slide = {
  id: string
  page: string
  imageSrc?: string
  imageAlt?: string
  title?: string
  description?: string
}

type Summary = {
  id: string
  title: string
  cover: PreviewItem
  thumbs: PreviewItem[]
  slides: Slide[]
}

const summaries: Summary[] = [
  {
    id: "ventilacao-mecanica",
    title: "Ventilação Mecânica",
    cover: {
      src: "/images/capa1.jpeg",
      label: "Capa",
    },
    thumbs: [
      { src: "/images/capa1.1.jpeg", label: "Página 1" },
      { src: "/images/capa1.2.jpeg", label: "Página 2" },
      { src: "/images/capa1.3.jpeg", label: "Página 3" },
    ],
    slides: [
      {
        id: "vm-cover",
        page: "Capa",
        imageSrc: "/images/capa1.jpeg",
        imageAlt: "Capa do resumo de Ventilação Mecânica",
      },
      {
        id: "vm-1",
        page: "Página 1",
        imageSrc: "/images/capa1.1.jpeg",
        imageAlt: "Página 1 do resumo de Ventilação Mecânica",
      },
      {
        id: "vm-2",
        page: "Página 2",
        imageSrc: "/images/capa1.2.jpeg",
        imageAlt: "Página 2 do resumo de Ventilação Mecânica",
      },
      {
        id: "vm-3",
        page: "Página 3",
        imageSrc: "/images/capa1.3.jpeg",
        imageAlt: "Página 3 do resumo de Ventilação Mecânica",
      },
      {
        id: "vm-4",
        page: "Página 4",
        imageSrc: "/images/capa1.4.jpeg",
        imageAlt: "Página 4 do resumo de Ventilação Mecânica",
      },
      {
        id: "vm-5",
        page: "Página 5",
        imageSrc: "/images/capa1.5.jpeg",
        imageAlt: "Página 5 do resumo de Ventilação Mecânica",
      },
      {
        id: "vm-6",
        page: "Página 6",
        imageSrc: "/images/capa1.6.jpeg",
        imageAlt: "Página 6 do resumo de Ventilação Mecânica",
      },
    ],
  },
  {
    id: "espirometria",
    title: "Espirometria",
    cover: {
      src: "/images/capa2.jpeg",
      label: "Capa",
    },
    thumbs: [
      { src: "/images/capa2.1.jpeg", label: "Página 1" },
      { src: "/images/capa2.3.jpeg", label: "Página 2" },
      { src: "/images/capa2.4.jpeg", label: "Página 3" },
    ],
    slides: [
      {
        id: "esp-cover",
        page: "Capa",
        imageSrc: "/images/capa2.jpeg",
        imageAlt: "Capa do resumo de Espirometria",
      },
      {
        id: "esp-1",
        page: "Página 1",
        imageSrc: "/images/capa2.1.jpeg",
        imageAlt: "Página 1 do resumo de Espirometria",
      },
      {
        id: "esp-2",
        page: "Página 2",
        imageSrc: "/images/capa2.3.jpeg",
        imageAlt: "Página 2 do resumo de Espirometria",
      },
      {
        id: "esp-3",
        page: "Página 3",
        imageSrc: "/images/capa2.4.jpeg",
        imageAlt: "Página 3 do resumo de Espirometria",
      },
      {
        id: "esp-4",
        page: "Página 4",
        imageSrc: "/images/capa2.5.jpeg",
        imageAlt: "Página 4 do resumo de Espirometria",
      },
    ],
  },
  {
    id: "achados-cardiologicos",
    title: "Achados Cardiológicos",
    cover: {
      src: "/images/capa3.jpeg",
      label: "Capa",
    },
    thumbs: [
      { src: "/images/capa3.1.jpeg", label: "Página 1" },
      { src: "/images/capa3.2.jpeg", label: "Página 2" },
      { src: "/images/capa3.3.jpeg", label: "Página 3" },
    ],
    slides: [
      {
        id: "cardio-cover",
        page: "Capa",
        imageSrc: "/images/capa3.jpeg",
        imageAlt: "Capa do resumo de Achados Cardiológicos",
      },
      {
        id: "cardio-1",
        page: "Página 1",
        imageSrc: "/images/capa3.1.jpeg",
        imageAlt: "Página 1 do resumo de Achados Cardiológicos",
      },
      {
        id: "cardio-2",
        page: "Página 2",
        imageSrc: "/images/capa3.2.jpeg",
        imageAlt: "Página 2 do resumo de Achados Cardiológicos",
      },
      {
        id: "cardio-3",
        page: "Página 3",
        imageSrc: "/images/capa3.3.jpeg",
        imageAlt: "Página 3 do resumo de Achados Cardiológicos",
      },
      {
        id: "cardio-4",
        page: "Página 4",
        imageSrc: "/images/capa3.4.jpeg",
        imageAlt: "Página 4 do resumo de Achados Cardiológicos",
      },
    ],
  },
]

function PreviewFrame({
  item,
  alt,
  className,
}: {
  item: PreviewItem
  alt: string
  className?: string
}) {
  if (item.src) {
    return (
      <div className={cn("relative overflow-hidden rounded-xl bg-white shadow-sm", className)}>
        <Image
          src={item.src}
          alt={alt}
          fill
          sizes="(max-width: 768px) 25vw, 160px"
          className="object-cover"
        />
      </div>
    )
  }

  return (
    <div
      className={cn(
        "flex items-center justify-center rounded-xl bg-white px-3 text-center text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-slate-500 shadow-sm",
        className,
      )}
    >
      {item.label}
    </div>
  )
}

function SummaryCard({
  summary,
  isActive,
  onSelect,
}: {
  summary: Summary
  isActive: boolean
  onSelect: () => void
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={isActive}
      className={cn(
        "block w-full rounded-[2rem] border border-[#ef5bb8] bg-[#ef5bb8] p-5 text-left transition-all duration-200 md:p-7",
        isActive
          ? "shadow-[0_16px_40px_-24px_rgba(0,0,0,0.45)]"
          : "hover:-translate-y-0.5 hover:shadow-[0_16px_40px_-24px_rgba(0,0,0,0.35)]",
      )}
    >
      <h3 className="text-center text-3xl font-bold text-black md:text-4xl">
        {summary.title}
      </h3>

      <div className="mt-5 grid grid-cols-[5.4rem_1fr] items-center gap-3 md:mt-6 md:grid-cols-[8.5rem_1fr] md:gap-4">
        <div className="px-1">
          <PreviewFrame
            item={summary.cover}
            alt={`Capa do resumo ${summary.title}`}
            className="aspect-[3/4] rotate-[-8deg] border border-black/10"
          />
        </div>

        <div className="grid grid-cols-3 gap-2 md:gap-3">
          {summary.thumbs.map((thumb) => (
            <PreviewFrame
              key={`${summary.id}-${thumb.label}`}
              item={thumb}
              alt={`${summary.title} ${thumb.label}`}
              className="aspect-[3/4] border border-black/10"
            />
          ))}
        </div>
      </div>

      <div className="mt-5 flex justify-center md:mt-6">
        <span className="inline-flex rounded-2xl bg-black px-6 py-2 text-lg font-semibold text-white shadow-sm">
          Quero esse resumo
        </span>
      </div>
    </button>
  )
}

function SummaryViewer({ summary }: { summary: Summary }) {
  const [api, setApi] = useState<CarouselApi>()
  const [current, setCurrent] = useState(1)

  useEffect(() => {
    if (!api) return

    const syncCurrent = () => {
      setCurrent(api.selectedScrollSnap() + 1)
    }

    syncCurrent()
    api.on("select", syncCurrent)
    api.on("reInit", syncCurrent)

    return () => {
      api.off("select", syncCurrent)
      api.off("reInit", syncCurrent)
    }
  }, [api])

  return (
    <div className="mt-10 rounded-[2rem] border border-black/8 bg-[#f3eee7] p-5 md:p-8">
      <div className="flex flex-col gap-4 border-b border-black/10 pb-5 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-500">
            Apresentação do resumo
          </p>
          <h3 className="mt-2 text-2xl font-serif font-bold text-slate-950 md:text-3xl">
            {summary.title}
          </h3>
        </div>

        <div className="rounded-full bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm">
          Página {current} de {summary.slides.length}
        </div>
      </div>

      <div className="mt-6">
        <Carousel
          setApi={setApi}
          opts={{ loop: false }}
          className="mx-auto max-w-4xl px-2 pb-12"
        >
          <CarouselContent>
            {summary.slides.map((slide) => (
              <CarouselItem key={slide.id}>
                {slide.imageSrc ? (
                  <div className="mx-auto max-w-[24rem] rounded-[1.75rem] bg-white p-3 shadow-[0_18px_45px_-28px_rgba(0,0,0,0.35)]">
                    <div className="mb-3 flex items-center justify-between px-1">
                      <span className="rounded-full bg-[#ef5bb8] px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-black">
                        {slide.page}
                      </span>
                      <span className="text-sm font-medium text-slate-500">
                        {summary.title}
                      </span>
                    </div>

                    <div className="relative aspect-[9/16] overflow-hidden rounded-[1.2rem] border border-black/10 bg-white">
                      <Image
                        src={slide.imageSrc}
                        alt={slide.imageAlt ?? slide.page}
                        fill
                        sizes="(max-width: 768px) 80vw, 420px"
                        className="object-contain"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="mx-auto flex min-h-[24rem] max-w-[24rem] flex-col items-center justify-center rounded-[1.75rem] bg-white p-8 text-center shadow-[0_18px_45px_-28px_rgba(0,0,0,0.35)]">
                    <span className="rounded-full bg-[#ef5bb8] px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-black">
                      {slide.page}
                    </span>
                    <h4 className="mt-5 text-3xl font-serif font-bold text-slate-950">
                      {slide.title}
                    </h4>
                    <p className="mt-4 max-w-sm text-base leading-7 text-slate-600">
                      {slide.description}
                    </p>
                  </div>
                )}
              </CarouselItem>
            ))}
          </CarouselContent>

          <CarouselPrevious className="left-1 top-1/2 border-black/10 bg-white text-black shadow-sm hover:bg-white" />
          <CarouselNext className="right-1 top-1/2 border-black/10 bg-white text-black shadow-sm hover:bg-white" />
        </Carousel>
      </div>

      <div className="mt-2 flex flex-wrap items-center justify-center gap-2">
        {summary.slides.map((slide, index) => {
          const isActive = current === index + 1

          return (
            <button
              key={slide.id}
              type="button"
              onClick={() => api?.scrollTo(index)}
              aria-label={`Ir para ${slide.page}`}
              className={cn(
                "h-2.5 rounded-full transition-all duration-200",
                isActive ? "w-8 bg-black" : "w-2.5 bg-black/20 hover:bg-black/35",
              )}
            />
          )
        })}
      </div>

      <div className="mt-8 flex justify-center">
        <Button className="rounded-2xl bg-black px-7 text-base text-white hover:bg-black/90">
          Quero esse resumo
          <ArrowRight className="size-4" />
        </Button>
      </div>
    </div>
  )
}

export function ResumosSection() {
  const [activeSummaryId, setActiveSummaryId] = useState(summaries[0].id)

  const activeSummary =
    summaries.find((summary) => summary.id === activeSummaryId) ?? summaries[0]

  return (
    <section id="resumos" className="bg-[#e8e2db] py-20 md:py-28">
      <div className="container mx-auto max-w-5xl px-4">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-4xl font-black uppercase tracking-[0.06em] text-primary md:text-6xl">
            Resumos
          </h2>
          <p className="font-serif text-3xl italic text-slate-950 md:text-5xl">
            Estratégicos
          </p>
          <p className="mt-6 text-lg leading-relaxed text-slate-800">
            Nesta área estão reunidos alguns resumos estratégicos focados na prática
            clínica, criados para facilitar o entendimento e apoiar o seu raciocínio
            nos estudos e nos atendimentos.
          </p>
        </div>

        <div className="mt-12 space-y-8">
          {summaries.map((summary) => (
            <SummaryCard
              key={summary.id}
              summary={summary}
              isActive={summary.id === activeSummary.id}
              onSelect={() => setActiveSummaryId(summary.id)}
            />
          ))}
        </div>

        <SummaryViewer summary={activeSummary} />

        <div className="mt-14 text-center text-slate-900">
          <p className="font-serif text-3xl italic">
            Para ter acesso aos resumos é só clicar em "Quero esse resumo"
          </p>
          <p className="mt-8 font-serif text-3xl italic">
            Breve mais resumos focados na prática!
          </p>
        </div>
      </div>
    </section>
  )
}
