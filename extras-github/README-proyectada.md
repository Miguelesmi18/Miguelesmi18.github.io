<!-- README para el repositorio de PROYECTADA. Cópialo como README.md en la raíz del repo.
     Rellena los [RELLENAR] y borra este comentario. Datos sacados de js/data.js del portafolio. -->

# PROYECTADA

> Proyecto intermodular de DAM: gestión de proyectos con una API REST, una app de escritorio y una app Android que comparten la misma base de datos.

> **Proyecto en equipo de 3 personas** (proyecto intermodular de 2.º de DAM). Todo el equipo trabaja en todas las partes.

![Estado](https://img.shields.io/badge/estado-En%20curso-1F6BFF?style=flat-square)
![C#](https://img.shields.io/badge/C%23-512BD4?logo=dotnet&logoColor=white&style=flat-square)
![ASP.NET Core](https://img.shields.io/badge/ASP.NET_Core-512BD4?logo=dotnet&logoColor=white&style=flat-square)
![Windows Forms](https://img.shields.io/badge/Windows_Forms-0078D4?style=flat-square)
![Kotlin](https://img.shields.io/badge/Kotlin-7F52FF?logo=kotlin&logoColor=white&style=flat-square)
![Android](https://img.shields.io/badge/Android-3DDC84?logo=android&logoColor=white&style=flat-square)
![SQL Server](https://img.shields.io/badge/SQL%20Server?style=flat-square)
![JWT](https://img.shields.io/badge/JWT?style=flat-square)
![Figma](https://img.shields.io/badge/Figma-F24E1E?logo=figma&logoColor=white&style=flat-square)
![Scrum](https://img.shields.io/badge/Scrum-0A1E4A?style=flat-square)

![Captura de PROYECTADA](docs/captura.webp)
<!-- [RELLENAR] Guarda una captura o GIF en docs/captura.webp (16:9). Usa la misma que en el portafolio. -->

## Qué hace

Proyecto intermodular de DAM: gestión de proyectos con una API REST, una app de escritorio y una app Android que comparten la misma base de datos.

## Tecnologías

C# · ASP.NET Core · Windows Forms · Kotlin · Android · SQL Server · JWT · Figma · Scrum

## Cómo ejecutarlo

```bash
# Repositorio privado del equipo. Requisitos: .NET 10, SQL Server 2019+ y Android Studio
# 1. Base de datos: ejecuta database/gestion_proyectos.sql en SSMS
# 2. API: copia api/appsettings.Development.example.json y pon tu cadena de conexión; luego dotnet run
# 3. Escritorio: abre desktop/GestionProyectos.Desktop/GestionProyectos.Desktop.sln en Visual Studio
# 4. Android: abre la carpeta mobile/ en Android Studio
```

## Qué hice yo

- Mi parte: participo en todas las partes y me encargo de la app de escritorio en Windows Forms (proyectos, tablero, cronograma, estadísticas y usuarios) y de su cliente HTTP para la API.
- API REST en ASP.NET Core (.NET 10) con autenticación JWT y dos roles: administrador y técnico.
- Modelo relacional de 9 tablas y 2 vistas, migrado de MySQL a SQL Server.
- App Android en Kotlin, wireframes en Figma y Scrum con sprints en Airtable y repositorio común en GitHub.
- API probada con 72 peticiones y 31 casos de error.

## Reto técnico

Compartir una sola base de datos entre los tres sin pisarnos. Cada uno tenía su propio SQL Server, así que la cadena de conexión pasó a appsettings.json para cambiarla sin tocar el código ni crear conflictos en Git. Después migramos el modelo de MySQL a SQL Server y lo llevamos al servidor del centro, con un script que solo crea y borra nuestras 9 tablas y 2 vistas.

## Estado

En curso · 2026

---

Hecho por **Miguel Martínez Costa** · [Portafolio](https://miguelesmi18.github.io/#proyectos/proyectada) · [LinkedIn](https://www.linkedin.com/in/miguel-martinez-costa-6265662ba)
