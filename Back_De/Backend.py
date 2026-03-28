import requests
from flask import Flask, request

# Pedir artista
artista = input("Escribe el nombre del artista: ")

# Buscar artista en Deezer
url = f"https://api.deezer.com/search/artist?q={artista}"
respuesta = requests.get(url).json()

# Obtener ID del artista
artist_id = respuesta["data"][0]["id"]

# Obtener canciones del artista
url_canciones = f"https://api.deezer.com/artist/{artist_id}/top?limit=20"
canciones = requests.get(url_canciones).json()

lista = []

print("\nCanciones:\n")

for i, cancion in enumerate(canciones["data"]):
    print(f"{i+1}. {cancion['title']}")
    lista.append(cancion["title"])

# Seleccionar canciones
seleccion = input("\nSelecciona números separados por coma (ej: 1,3,5): ")

indices = seleccion.split(",")

playlist = []

for i in indices:
    playlist.append(lista[int(i)-1])

# Mostrar playlist
print("\nTu Playlist:\n")

for song in playlist:
    print(song)

