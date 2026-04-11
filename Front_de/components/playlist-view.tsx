"use client"

import { ArrowLeft, Clock, ListMusic, Pause, Play, Trash2, Music } from "lucide-react"
import type { Track } from "@/lib/types"
import Image from "next/image"
import { useRef, useState } from "react"

interface PlaylistViewProps {
  tracks: Track[]
  onBack: () => void
  onRemoveTrack: (id: number) => void
}
// Función para convertir segundos a formato mm:ss
function formatDuration(seconds: number) {
  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60
  return `${mins}:${secs.toString().padStart(2, "0")}`
}
// Función para calcular duración total de la playlist
function formatTotalDuration(seconds: number) {
  const hours = Math.floor(seconds / 3600)
  const mins = Math.floor((seconds % 3600) / 60)
  const secs = seconds % 60
  if (hours > 0) {
    return `${hours} h ${mins} min ${secs} s`
  }
  return `${mins} min ${secs} s`
}

export function PlaylistView({ tracks, onBack, onRemoveTrack }: PlaylistViewProps) {
    // Suma la duración de todas las canciones para obtener la duración total de la playlist
  const totalDuration = tracks.reduce((acc, track) => acc + track.duration, 0)
  const [playingId, setPlayingId] = useState<number | null>(null)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  const handlePlay = (track: Track) => {
    if (playingId === track.id) {
      audioRef.current?.pause()
      setPlayingId(null)
      return
    }

    if (audioRef.current) {
      audioRef.current.pause()
    }

    const audio = new Audio(track.preview)
    audio.crossOrigin = "anonymous"
    audioRef.current = audio
    audio.play()
    setPlayingId(track.id)

    audio.onended = () => {
      setPlayingId(null)
    }
  }

  return (
    <div className="w-full max-w-3xl mx-auto animate-slide-up">
      {/* Botón para regresar a la búsqueda */}
      <button
        onClick={onBack}
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8 group"
      >
        <ArrowLeft className="h-4 w-4 group-hover:-translate-x-0.5 transition-transform" />
        Volver a buscar
      </button>

      {/* Playlist header */}
      <div className="relative flex flex-col sm:flex-row items-center sm:items-end gap-6 mb-10 p-8 rounded-3xl bg-card/50 border border-border/50 overflow-hidden">
        {/* Aquí se muestran hasta 4 portadas de álbum como collage */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--primary)_0%,_transparent_50%)] opacity-[0.06] pointer-events-none" />

        <div className="relative w-44 h-44 rounded-2xl bg-card border border-border flex items-center justify-center flex-shrink-0 shadow-2xl shadow-background/50 overflow-hidden">
          {tracks.length > 0 ? (
            <div className="grid grid-cols-2 grid-rows-2 w-full h-full">
              {[...tracks.slice(0, 4)].map((track, i) => (
                <Image
                  key={track.id}
                  src={track.albumCover}
                  alt={track.album}
                  width={88}
                  height={88}
                  className="w-full h-full object-cover"
                  style={{ gridColumn: i % 2 + 1, gridRow: Math.floor(i / 2) + 1 }}
                />
              ))}
              {tracks.length < 4 &&
                Array.from({ length: 4 - Math.min(tracks.length, 4) }).map((_, i) => (
                  <div
                    key={`empty-${i}`}
                    className="w-full h-full bg-muted flex items-center justify-center"
                  >
                    <Music className="h-5 w-5 text-muted-foreground/30" />
                  </div>
                ))
              }
            </div>
          ) : (
            <ListMusic className="h-16 w-16 text-muted-foreground/40" />
          )}
        </div>

        <div className="relative flex flex-col gap-2 text-center sm:text-left pb-1">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
            Playlist
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground tracking-tight text-balance">
            Mi Playlist
          </h2>
          <div className="flex items-center gap-3 text-sm text-muted-foreground justify-center sm:justify-start mt-1">
            <span className="font-medium text-secondary-foreground">
              {tracks.length} {tracks.length === 1 ? "cancion" : "canciones"}
            </span>
            <span className="h-1 w-1 rounded-full bg-muted-foreground" />
            <span>{formatTotalDuration(totalDuration)}</span>
          </div>
        </div>
      </div>

      {/* Track list header */}
      {tracks.length > 0 && (
        <>
          <div className="flex items-center gap-4 px-5 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-widest border-b border-border/60">
            <span className="w-10 text-center">#</span>
            <span className="flex-1">Titulo</span>
            <span className="hidden sm:block w-44">Album</span>
            <span className="w-14 text-right flex items-center justify-end gap-1">
              <Clock className="h-3.5 w-3.5" />
            </span>
            <span className="w-12" />
          </div>

          <div className="flex flex-col gap-0.5 mt-1">
            {tracks.map((track, index) => {
              const isPlaying = playingId === track.id
              return (
                <div
                  key={track.id}
                  className={`opacity-0 animate-float-in flex items-center gap-4 px-5 py-3 rounded-xl transition-all duration-200 group ${
                    isPlaying ? "bg-primary/8 ring-1 ring-primary/20" : "hover:bg-secondary/80"
                  }`}
                  style={{ animationDelay: `${index * 0.04}s` }}
                >
                  {/* Index */}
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
                        <button
                          onClick={() => handlePlay(track)}
                          className="absolute inset-0 flex items-center justify-center rounded-lg bg-background/70 backdrop-blur-[2px] opacity-0 group-hover/cover:opacity-100 transition-opacity"
                          aria-label={isPlaying ? "Pausar" : "Reproducir"}
                        >
                          {isPlaying ? (
                            <Pause className="h-5 w-5 text-foreground fill-foreground" />
                          ) : (
                            <Play className="h-5 w-5 text-foreground fill-foreground" />
                          )}
                        </button>
                      )}
                    </div>
                    <div className="min-w-0 flex flex-col gap-0.5">
                      <p className={`text-sm font-semibold truncate transition-colors ${isPlaying ? "text-primary" : "text-foreground"}`}>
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

                  {/* Remove */}
                  <span className="w-12 flex items-center justify-center">
                    <button
                      onClick={() => onRemoveTrack(track.id)}
                      className="h-8 w-8 rounded-lg flex items-center justify-center text-muted-foreground hover:text-destructive hover:bg-destructive/10 opacity-0 group-hover:opacity-100 transition-all"
                      aria-label="Eliminar de playlist"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </span>
                </div>
              )
            })}
          </div>
        </>
      )}

      {tracks.length === 0 && (
        <div className="flex flex-col items-center justify-center py-24 text-muted-foreground">
          <div className="h-20 w-20 rounded-2xl bg-muted/50 flex items-center justify-center mb-6">
            <ListMusic className="h-10 w-10 opacity-40" />
          </div>
          <p className="text-xl font-semibold text-foreground mb-1">Tu playlist esta vacia</p>
          <p className="text-sm">Vuelve atras y agrega canciones para empezar</p>
        </div>
      )}
    </div>
  )
}
