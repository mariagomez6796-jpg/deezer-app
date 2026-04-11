import { NextRequest, NextResponse } from "next/server"

//usa la direccion del contenedor de docker para acceder al backend
const BACKEND_URL = process.env.BACKEND_URL || "http://backend:3001"

//funcionn que se ejecuta cuando el front busca el nombre del artista, se encarga de hacer la peticion al backend y devolver los datos al front

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const query = searchParams.get("q")
//Validación: si no mandan el nombre del artista, se manda error
  if (!query) {
    return NextResponse.json({ error: "Query is required" }, { status: 400 })
  }

  try {
    const res = await fetch(
      `${BACKEND_URL}/artist?name=${encodeURIComponent(query)}`,
      { next: { revalidate: 60 } }
    )
 // Si Flask responde con error, lo regresamos al frontend
    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}))
      const message =
        errorData?.error || "Error from backend when fetching artist"
      return NextResponse.json({ error: message }, { status: res.status })
    }
 // Recibimos las canciones que Flask obtuvo de Deezer
    const data = await res.json()
 // Si no hay canciones, regresamos lista vacía
    if (!Array.isArray(data) || data.length === 0) {
      return NextResponse.json({ tracks: [] })
    }

    const tracks = data.map((track: any) => ({
      id: track.id,
      title: track.title,
      duration: track.duration,
      preview: track.preview,
      artist: track.artist,
      artistImage: track.cover,
      album: track.album,
      albumCover: track.cover,
    }))
 // Regresamos las canciones ya listas para el frontend
    return NextResponse.json({ tracks })
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch tracks" },
      { status: 500 }
    )
  }
}
