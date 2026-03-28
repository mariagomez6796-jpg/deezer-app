from flask import Flask, request, jsonify
import requests
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Permite conexión con frontend (Next.js u otros)

# Ruta principal (para evitar 404)
@app.route("/")
def home():
    return "API de Deezer funcionando 🎵"

# Ruta para buscar artista
@app.route("/artist")
def get_artist():
    nombre = request.args.get("name")

    # Validación del parámetro
    if not nombre:
        return jsonify({"error": "Debes proporcionar un nombre de artista"}), 400

    # Buscar artista en Deezer
    url = f"https://api.deezer.com/search/artist?q={nombre}"
    
    try:
        respuesta = requests.get(url).json()
    except:
        return jsonify({"error": "Error al conectar con Deezer"}), 500

    # Validar si encontró resultados
    if not respuesta.get("data"):
        return jsonify({"error": "Artista no encontrado"}), 404

    artist_id = respuesta["data"][0]["id"]

    # Obtener canciones del artista
    url_canciones = f"https://api.deezer.com/artist/{artist_id}/top?limit=20"

    try:
        canciones = requests.get(url_canciones).json()
    except:
        return jsonify({"error": "Error al obtener canciones"}), 500

    lista = []

    # Formatear datos
    for cancion in canciones.get("data", []):
        lista.append({
            "id": cancion["id"],
            "title": cancion["title"],
            "artist": cancion["artist"]["name"],
            "album": cancion["album"]["title"],
            "duration": cancion["duration"],
            "preview": cancion["preview"],
            "cover": cancion["album"]["cover_medium"]
        })

    return jsonify(lista)

MAX_CANCIONES = 10

playlists = {
    1:[]
}

@app.route("/playlist/add", methods=["POST"])
def agregar_cancion():
    data = request.json
    canciones = data.get("canciones", [])

    # 🔒 Validar límite
    if len(canciones) > MAX_CANCIONES:
        return jsonify({
            "error": "Máximo 10 canciones"
        }), 400

    # 🔄 REEMPLAZAR playlist completa
    playlists[1] = canciones

    return jsonify({
        "mensaje": "Playlist actualizada",
        "total": len(playlists[1])
    })

@app.route("/playlist", methods=["GET"])
def ver_playlist():
    return jsonify(playlists[1])

# Ejecutar servidor
if __name__ == "__main__":
    app.run(host="0.0.0.0", port=3001, debug=True)