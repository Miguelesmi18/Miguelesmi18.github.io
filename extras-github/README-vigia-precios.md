
<!-- OJO: el README que ya tienes en vigia-precios es MÁS completo que este. No lo sustituyas;
     solo sube la imagen que le falta: docs/img/telegram-resumen.png. Este archivo queda como referencia. -->
<!-- README para el repositorio de Vigía de precios con IA. Cópialo como README.md en la raíz del repo.
     Rellena los [RELLENAR] y borra este comentario. Datos sacados de js/data.js del portafolio. -->

# Vigía de precios con IA

> Un agente de IA que vigila los precios de lo que sigo y me avisa por Telegram de las ofertas reales, descartando las falsas.

![Estado](https://img.shields.io/badge/estado-En%20marcha%2024%20h-1F6BFF?style=flat-square)
![Python](https://img.shields.io/badge/Python-3776AB?logo=python&logoColor=white&style=flat-square)
![Hermes Agent](https://img.shields.io/badge/Hermes_Agent-1F6BFF?style=flat-square)
![Gemini API](https://img.shields.io/badge/Gemini_API-8E75B2?logo=googlegemini&logoColor=white&style=flat-square)
![SQLite](https://img.shields.io/badge/SQLite-003B57?logo=sqlite&logoColor=white&style=flat-square)
![matplotlib](https://img.shields.io/badge/matplotlib?style=flat-square)
![Ubuntu Server](https://img.shields.io/badge/Ubuntu_Server-E95420?logo=ubuntu&logoColor=white&style=flat-square)
![pytest](https://img.shields.io/badge/pytest-0A9EDC?logo=pytest&logoColor=white&style=flat-square)
![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-2088FF?logo=githubactions&logoColor=white&style=flat-square)

![Captura de Vigía de precios con IA](docs/captura.webp)
<!-- [RELLENAR] Guarda una captura o GIF en docs/captura.webp (16:9). Usa la misma que en el portafolio. -->

## Qué hace

Un agente de IA que vigila los precios de lo que sigo y me avisa por Telegram de las ofertas reales, descartando las falsas.

## Tecnologías

Python · Hermes Agent · Gemini API · SQLite · matplotlib · Ubuntu Server · pytest · GitHub Actions

## Arquitectura

```
Telegram ⇄ Hermes Agent + Gemini (skill propia)
              │
              ▼
     Scripts Python (tareas programadas)
              │
              ▼
APIs REST (IsThereAnyDeal · GG.deals · SerpApi)
              │
              ▼
           SQLite
── todo en Ubuntu Server 24 h (SSH con claves, firewall) ──
GitHub Actions + pytest (72 tests)
```

## Cómo ejecutarlo

```bash
# Requisitos: Python 3, una clave de la API de Gemini y claves de IsThereAnyDeal, GG.deals y SerpApi
git clone https://github.com/Miguelesmi18/vigia-precios.git
cd vigia-precios
python3 -m venv .venv && source .venv/bin/activate
pip install -e ".[dev]"
cp .env.example .env   # pon tus claves (el .env nunca se sube)
pytest -q              # 72 tests
```

## Qué hice yo

- Configuré Hermes Agent (Nous Research) con Gemini para hablar con él por Telegram, con una skill propia que consulta mis precios.
- Programé en Python las tareas que Hermes ejecuta 4 veces al día y cada lunes: avisos de ofertas nuevas (sin repetir), detector de ofertas falsas y resumen semanal con gráfica.
- Conecté APIs REST oficiales (IsThereAnyDeal, GG.deals y SerpApi), sin scraping, y guardo el historial de precios en SQLite.
- Monté el servidor 24 h en un portátil reciclado con Ubuntu Server (SSH con claves y firewall) y lo cubrí con 72 tests de pytest en GitHub Actions.

## Reto técnico

Distinguir una rebaja real de una falsa. El detector compara cada precio con el historial guardado en SQLite y aplica tres comprobaciones: la regla europea de los 30 días (Omnibus), si el precio se infló justo antes de la «rebaja» y el mínimo histórico. Además, las tareas automáticas se ejecutan sin pasar por la IA, así que el modelo solo se usa cuando le hago una pregunta.

## Estado

En marcha 24 h · 2026

---

Hecho por **Miguel Martínez Costa** · [Portafolio](https://miguelesmi18.github.io/#proyectos/vigia-precios) · [LinkedIn](https://www.linkedin.com/in/miguel-martinez-costa-6265662ba)
