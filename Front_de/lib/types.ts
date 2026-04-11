// Sirve como contrato para que todo el proyecto use la misma estructura

export interface Track {
  id: number
  title: string
  duration: number
  preview: string
  artist: string
  artistImage: string
  album: string
  albumCover: string
}
