"use client"

import { Music2 } from "lucide-react"

export function HeroSection() {
  return (
    <div className="relative flex flex-col items-center gap-5 text-center mb-12 pt-4">
      {/* Ambient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-80 h-80 rounded-full bg-primary/8 blur-[120px] pointer-events-none animate-pulse-glow" />

      <div className="relative">
        <div className="h-20 w-20 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center backdrop-blur-sm">
          <Music2 className="h-10 w-10 text-primary" strokeWidth={1.5} />
        </div>
        <div className="absolute -bottom-1 -right-1 h-4 w-4 rounded-full bg-primary animate-pulse" />
      </div>

      <div className="flex flex-col gap-2">
        <h1 className="text-5xl sm:text-6xl font-bold tracking-tighter text-foreground text-balance">
          Soundwave
        </h1>
        <p className="text-base text-muted-foreground max-w-sm mx-auto leading-relaxed text-pretty">
          Encuentra artistas, explora su discografia y arma tu playlist perfecta.
        </p>
      </div>
    </div>
  )
}
