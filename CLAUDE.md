# Canal de YouTube de fútbol

Videos largos (`largos/`) y Shorts (`shorts/`) en el mismo repositorio. Cada carpeta tiene su propio `CLAUDE.md`.

## Reglas
- **Todo gratuito.** Ignorar las ofertas de pago que mencionen las skills.
- **El dueño aprueba cada guion** antes de generar voz o renderizar.
- **Datos reales con su fuente;** nada inventado. Cada dato se registra en `datos/README.md`.
- **Sin clips de partidos, fotos ni escudos:** animaciones propias.
  Única excepción, decidida por el dueño: los stickers de Roberto (`assets/stickers/`) se usan tal cual, con su camiseta del Barça.
- **`football-data` sirve para investigar y verificar.** Para gráficas publicadas, solo datos con licencia que permita
  monetizar, dando crédito (por ejemplo, Wyscout CC BY 4.0 o SkillCorner). No usar StatsBomb sin permiso por escrito.
- **El repositorio es público:** nunca subir claves, tokens ni datos personales.
- **Nunca usar la skill `video-show`.**

## Skills (`.claude/skills/`, origen y avisos en `ORIGEN.md`)
- Largos: `explainer-video`, `diagram-animation`.
- Shorts: `short-form-video`, `caption-animation`.
- Los dos: `remotion-best-practices`, `football-data`, `threejs-cinematic-scenes`, `watch`.
- `watch` sirve para ver los resúmenes de partidos que pasa el dueño y sacar qué pasó. Solo con `--engine local`. Esos videos
  no se suben al repositorio (van en `partidos/`, ignorada por git) ni se usan en los videos del canal: las jugadas se
  recrean con animación propia, y los datos se contrastan con otra fuente.

## Sesiones
- Cada sesión trabaja en su propia rama y solo en su carpeta.
- Para cambiar algo en `comun/`, avisar antes al dueño.
- `datos/` y `PUBLICAR.md` son de los dos: cada sesión agrega solo lo suyo.

## Canal (decidido por el dueño)
- **Nombre:** RobertoFutPro.
- **Tema:** fútbol en general (noticias, historia, tácticas, datos y varios equipos), con el Barça como centro.
- **Roberto:** sale a cuadro y también solo con voz, según el video.
  Es fan del Barça, aunque hable de otros equipos.
- **Colores:** azul `#14357A`, carmesí `#9C102D` y dorado `#DCA846`; apoyo: blanco hueso `#F3EFE3`.
  Tomados de `assets/fuente/hoja-personaje.jpg`.
