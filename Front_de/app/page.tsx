"use client"

import { useState, useCallback } from "react"
import  SearchBar  from "@/components/search-bar"
import { TrackList } from "@/components/track-list"
import { PlaylistView } from "@/components/playlist-view"
import { HeroSection } from "@/components/hero-section"
import type { Track } from "@/lib/types"
import { ListMusic, Music, Loader2 } from "lucide-react"
import { ErrorMessage } from "@/components/ui/ErrorMessage"

type View = "search" | "playlist"

export default function Home() {
  const [tracks, setTracks] = useState<Track[]>([])// Canciones que devuelve la búsqueda
  const [playlist, setPlaylist] = useState<Track[]>([])// Canciones seleccionadas por el usuario
  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set()) // IDs seleccionados
  const [isLoading, setIsLoading] = useState(false) // Indicador de carga
  const [searchedArtist, setSearchedArtist] = useState("")
  const [view, setView] = useState<View>("search")
  const [hasSearched, setHasSearched] = useState(false)
  const [error, setError] = useState("")


// Mostrar error por 3 segundos
  const showError = (msg: string) => {
  setError("")
  requestAnimationFrame(() => {
    setError(msg)
    setTimeout(() => setError(""), 3000)
  })
}

  const handleSearch = useCallback(async (query: string) => {
    setIsLoading(true)
    setHasSearched(true)
    try {
      // Petición al route de Next que conecta con Flask
      const res = await fetch(`/api/search?q=${encodeURIComponent(query)}`)
      const data = await res.json()
 // Guardar canciones obtenidas
      if (!data.tracks) {
        setTracks([])
      } else {
        setTracks(data.tracks)
      }

      setSearchedArtist(query)
    } catch {
      setTracks([])
    } finally {
      setIsLoading(false)
    }
  }, [])

//seleccionar o deseleccionar canción, y agregar o quitar de la playlist según corresponda
  const handleToggleTrack = useCallback((track: Track) => {
  setSelectedIds((prev) => {
    const next = new Set(prev)

    if (next.has(track.id)) {
      // quitar selección
      next.delete(track.id)

      setPlaylist((pl) => pl.filter((t) => t.id !== track.id))
    } else {
      //  validar límite
      if (playlist.length >= 10) {
        showError("Solo puedes agregar máximo 10 canciones")
        return prev //  esto mantiene el estado y la animación correcta
      }

      // agregar selección
      next.add(track.id)

      setPlaylist((pl) => {
        const exists = pl.some((t) => t.id === track.id)
        if (exists) return pl
        return [...pl, track]
      })
    }

    return next
  })
}, [playlist])
//eliminar canción de la playlist y quitar selección
  const handleRemoveTrack = useCallback((id: number) => {
    setPlaylist((pl) => pl.filter((t) => t.id !== id))
    setSelectedIds((prev) => {
      const next = new Set(prev)
      next.delete(id)
      return next
    })
  }, [])
//crear playlist en el backend y mostrar vista de playlist
  const handleCreatePlaylist = async () => {
  try {
    const res = await fetch("http://localhost:3001/playlist/add", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        canciones: playlist,
      }),
    })

    const data = await res.json()

    if (!res.ok) {
      alert(data.error) // límite alcanzado
      return
    }

    // Si todo salió bien
    setView("playlist")

  } catch (error) {
    console.error(error)
    alert("Error al conectar con el servidor")
  }
}

  const handleBack = () => {
    setView("search")
  }

  return (
    <main className="min-h-screen bg-background relative overflow-hidden">
      {/* Subtle background texture */}
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,_var(--primary),_transparent)] opacity-[0.03] pointer-events-none" />

      <div className="fixed top-5 right-5 z-50">
      {error && <ErrorMessage message={error} />}
      </div>

      <div className="relative max-w-4xl mx-auto px-5 py-10 sm:py-16">
        // Vista de búsqueda
        {view === "search" ? (
          <>
            <HeroSection />
//barra de busqueda con indicador de carga integrado
            <SearchBar onSearch={handleSearch} isLoading={isLoading} />

            {/* Floating playlist bar */}
            {playlist.length > 0 && (
              <div className="flex justify-center mt-8 animate-slide-up">
                <button
                  onClick={handleCreatePlaylist}
                  className="flex items-center gap-3 px-7 py-3.5 rounded-2xl bg-primary text-primary-foreground font-semibold text-sm hover:brightness-110 active:scale-[0.97] transition-all shadow-xl shadow-primary/25"
                >
                  <ListMusic className="h-4 w-4" />
                  <span>Ver mi playlist</span>
                  <span className="h-6 px-2.5 rounded-lg bg-primary-foreground/20 text-primary-foreground text-xs font-bold flex items-center">
                    {playlist.length}
                  </span>
                </button>
              </div>
            )}

            {/* Loading state */}
            {isLoading && (
              <div className="flex flex-col items-center justify-center py-24 gap-4">
                <div className="relative">
                  <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center">
                    <Loader2 className="h-6 w-6 text-primary animate-spin" />
                  </div>
                </div>
                <p className="text-sm text-muted-foreground font-medium">
                  Buscando canciones...
                </p>
              </div>
            )}

            {/* Results */}
            {!isLoading && tracks.length > 0 && (
              <div className="mt-10 animate-slide-up">
                <div className="flex items-center justify-between mb-5">
                  <div className="flex flex-col gap-1">
                    <h2 className="text-xl font-bold text-foreground">
                      Resultados
                    </h2>
                    <p className="text-sm text-muted-foreground">
                      {'Mostrando canciones de '}
                      <span className="text-primary font-medium">
                        {searchedArtist}
                      </span>
                    </p>
                  </div>
                  <span className="text-xs text-muted-foreground font-medium px-3 py-1.5 rounded-lg bg-secondary">
                    {tracks.length} canciones
                  </span>
                </div>
                <TrackList
                  tracks={tracks}
                  selectedIds={selectedIds}
                  onToggleTrack={handleToggleTrack}
                />
              </div>
            )}

            {/* Empty state */}
            {!isLoading && hasSearched && tracks.length === 0 && (
              <div className="flex flex-col items-center justify-center py-24 text-muted-foreground animate-slide-up">
                <div className="h-20 w-20 rounded-2xl bg-muted/50 flex items-center justify-center mb-6">
                  <Music className="h-10 w-10 opacity-40" />
                </div>
                <p className="text-xl font-semibold text-foreground mb-1">
                  Sin resultados
                </p>
                <p className="text-sm">
                  Intenta buscar con otro nombre de artista
                </p>
              </div>
            )}
          </>
        ) : (
          <PlaylistView
            tracks={playlist}
            onBack={handleBack}
            onRemoveTrack={handleRemoveTrack}
          />
        )}
      </div>
    </main>
  )
}
