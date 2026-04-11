"use client"

import { Check, Clock, Plus, Play } from "lucide-react"
import type { Track } from "@/lib/types"
import Image from "next/image"
import { useRef, useState } from "react"

interface TrackListProps {
  tracks: Track[]
  selectedIds: Set<number>
  onToggleTrack: (track: Track) => void
}
// Función auxiliar para convertir segundos a formato mm:ss
function formatDuration(seconds: number) {
  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60
  return `${mins}:${secs.toString().padStart(2, "0")}`
}

export function TrackList({ tracks, selectedIds, onToggleTrack }: TrackListProps) {
  // Guarda el id de la canción que se está reproduciendo (preview)
  const [playingId, setPlayingId] = useState<number | null>(null)
  // Referencia al audio que se está reproduciendo
  const audioRef = useRef<HTMLAudioElement | null>(null)

 // Función para reproducir / pausar el preview de Deezer
  const handlePreview = (e: React.MouseEvent, track: Track) => {
    e.stopPropagation()
    if (playingId === track.id) {
      audioRef.current?.pause()
      setPlayingId(null)
      return
    }
    if (audioRef.current) {
      audioRef.current.pause()
    }
     // Crea un nuevo audio con el preview que viene de Deezer
    const audio = new Audio(track.preview)
    audio.crossOrigin = "anonymous"
    audioRef.current = audio
    audio.play()
    setPlayingId(track.id)
    audio.onended = () => setPlayingId(null)
  }

  return (
    <div className="w-full">
      {/* Header */}
      <div className="flex items-center gap-4 px-5 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-widest border-b border-border/60">
        <span className="w-10 text-center">#</span>
        <span className="flex-1">Titulo</span>
        <span className="hidden sm:block w-44">Album</span>
        <span className="w-14 text-right flex items-center justify-end gap-1">
          <Clock className="h-3.5 w-3.5" />
        </span>
        <span className="w-12" />
      </div>

      {/* Lista de canciones */}
      <div className="flex flex-col gap-0.5 mt-1">
        {tracks.map((track, index) => {
          const isSelected = selectedIds.has(track.id)
          const isPlaying = playingId === track.id
          return (
            <button
              key={track.id}
              onClick={() => onToggleTrack(track)}
              className={`opacity-0 animate-float-in flex items-center gap-4 px-5 py-3 rounded-xl transition-all duration-200 text-left w-full group ${
                isSelected
                  ? "bg-primary/8 ring-1 ring-primary/20"
                  : "hover:bg-secondary/80"
              }`}
              style={{ animationDelay: `${Math.min(index * 0.03, 0.5)}s` }}
            >
              {/* Número de la canción o animación si está sonando */}
              <span className="w-10 text-center text-sm tabular-nums text-muted-foreground">
                {isPlaying ? (
                  <span className="flex items-center justify-center gap-0.5">
                    <span className="w-0.5 h-3 bg-primary rounded-full animate-bounce" style={{ animationDelay: "0s" }} />
                    <span className="w-0.5 h-4 bg-primary rounded-full animate-bounce" style={{ animationDelay: "0.15s" }} />
                    <span className="w-0.5 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "0.3s" }} />
                  </span>
                ) : (
                  index + 1
                )}
              </span>

              {/* Cover + Info */}
              <div className="flex items-center gap-3.5 flex-1 min-w-0">
                <div className="relative flex-shrink-0 group/cover">
                  <Image
                    src={track.albumCover}
                    alt={track.album}
                    width={48}
                    height={48}
                    className="rounded-lg object-cover shadow-md"
                  />
                  {track.preview && (
                    <div
                      role="button"
                      tabIndex={-1}
                      onClick={(e) => handlePreview(e, track)}
                      className="absolute inset-0 flex items-center justify-center rounded-lg bg-background/70 backdrop-blur-[2px] opacity-0 group-hover/cover:opacity-100 transition-opacity cursor-pointer"
                    >
                      <Play className="h-5 w-5 text-foreground fill-foreground" />
                    </div>
                  )}
                </div>
                <div className="min-w-0 flex flex-col gap-0.5">
                  <p className={`text-sm font-semibold truncate transition-colors ${isSelected || isPlaying ? "text-primary" : "text-foreground"}`}>
                    {track.title}
                  </p>
                  <p className="text-xs text-muted-foreground truncate">
                    {track.artist}
                  </p>
                </div>
              </div>

              {/* Album */}
              <span className="hidden sm:block w-44 text-sm text-muted-foreground truncate">
                {track.album}
              </span>

              {/* Duration */}
              <span className="w-14 text-right text-sm text-muted-foreground tabular-nums font-medium">
                {formatDuration(track.duration)}
              </span>

              {/* Indicador visual si está seleccionada */}
              <span className="w-12 flex items-center justify-center">
                {isSelected ? (
                  <span className="h-7 w-7 rounded-lg bg-primary flex items-center justify-center shadow-lg shadow-primary/30">
                    <Check className="h-4 w-4 text-primary-foreground" strokeWidth={3} />
                  </span>
                ) : (
                  <span className="h-7 w-7 rounded-lg border border-border flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all hover:border-primary/50 hover:bg-primary/10">
                    <Plus className="h-4 w-4 text-muted-foreground" />
                  </span>
                )}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
