<!-- README para el repositorio de Fruit Catcher. Cópialo como README.md en la raíz del repo.
     Rellena los [RELLENAR] y borra este comentario. Datos sacados de js/data.js del portafolio. -->

# Fruit Catcher

> Juego de escritorio en Java: recoge la fruta que cae, esquiva las rocas y guarda las mejores puntuaciones en una base de datos.

![Estado](https://img.shields.io/badge/estado-Terminado-1F6BFF?style=flat-square)
![Java](https://img.shields.io/badge/Java-ED8B00?logo=openjdk&logoColor=white&style=flat-square)
![Swing](https://img.shields.io/badge/Swing-5382A1?style=flat-square)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?logo=mysql&logoColor=white&style=flat-square)
![JDBC](https://img.shields.io/badge/JDBC-5382A1?style=flat-square)

![Captura de Fruit Catcher](docs/captura.webp)
<!-- [RELLENAR] Guarda una captura o GIF en docs/captura.webp (16:9). Usa la misma que en el portafolio. -->

## Qué hace

Juego de escritorio en Java: recoge la fruta que cae, esquiva las rocas y guarda las mejores puntuaciones en una base de datos.

## Tecnologías

Java · Swing · MySQL · JDBC

## Cómo ejecutarlo

```bash
# Requisitos: JDK 25 (el .jar incluido está compilado con Java 25) y MySQL
git clone https://github.com/Miguelesmi18/Fruit-Catcher-Java-Swing-MySQL-.git
# 1. Crea la base de datos ejecutando fruit_catcher.sql en MySQL Workbench
# 2. Ajusta usuario y contraseña en src/FruitCatcher/GestorBaseDatos.java
# 3. Ejecuta JuegoCazaFrutas.java en IntelliJ IDEA (con mysql-connector-j en Libraries)
#    o directamente:  java -jar "Fruit_catcher_jar4/Fruit catcher.jar"
```

## Qué hice yo

- Juego en Java Swing con temporizador, puntos (manzana +10, piña +50) y vidas que se pierden con las rocas.
- Puntuaciones guardadas en MySQL mediante JDBC, con una clase propia para la base de datos.
- Empaquetado como .jar ejecutable.

## Reto técnico

[RELLENAR]

## Estado

Terminado · 2026

---

Hecho por **Miguel Martínez Costa** · [Portafolio](https://miguelesmi18.github.io/#proyectos/fruit-catcher) · [LinkedIn](https://www.linkedin.com/in/miguel-martinez-costa-6265662ba)
