# Origen de las skills

Copiadas sin modificar el 2026-12-29. Licencias completas en `licencias/`.

| Skill | Enlace | Commit | Licencia |
|---|---|---|---|
| remotion-best-practices | https://github.com/remotion-dev/skills/tree/main/skills/remotion-best-practices | `f5a5c35113cc558a1cadb5c2c1201adbdba368e3` | Remotion License (ver nota) · `remotion-LICENSE.md` |
| football-data | https://github.com/machina-sports/sports-skills/tree/main/skills/football-data | `7f23ce078b9d993dcdf041343a7032db75fc69b2` | MIT, Machina Sports · `sports-skills-MIT.txt` |
| threejs-cinematic-scenes | https://github.com/ChristopherArgenis/Py_UniversoDC_YT/tree/main/.claude/skills/threejs-cinematic-scenes (original: https://github.com/michaelheina/threejs-cinematic-skill-for-agents) | `3859a85cb6dfc32b3913ef077932fb814f015c64` | MIT, Michael Heina · `threejs-cinematic-scenes-MIT.txt` |
| explainer-video | https://github.com/ChristopherArgenis/Py_UniversoDC_YT/tree/main/.claude/skills/explainer-video (original: iart-ai) | `3859a85cb6dfc32b3913ef077932fb814f015c64` | MIT, iart.ai · `iart-ai-MIT.txt` |
| diagram-animation | https://github.com/ChristopherArgenis/Py_UniversoDC_YT/tree/main/.claude/skills/diagram-animation (original: iart-ai) | `3859a85cb6dfc32b3913ef077932fb814f015c64` | MIT, iart.ai · `iart-ai-MIT.txt` |
| short-form-video | https://github.com/ChristopherArgenis/Py_UniversoDC_YT/tree/main/.claude/skills/short-form-video (original: iart-ai) | `3859a85cb6dfc32b3913ef077932fb814f015c64` | MIT, iart.ai · `iart-ai-MIT.txt` |
| caption-animation | https://github.com/ChristopherArgenis/Py_UniversoDC_YT/tree/main/.claude/skills/caption-animation (original: iart-ai) | `3859a85cb6dfc32b3913ef077932fb814f015c64` | MIT, iart.ai · `iart-ai-MIT.txt` |

El commit es el del repositorio de donde se copió cada carpeta.

## Avisos
- **remotion-best-practices:** `remotion-dev/skills` no trae archivo de licencia. Se guardó la de Remotion
  (`remotion-dev/remotion`, commit `fb252502fd68475967bfbacca749dda48ad2080a`): gratis, incluso para uso comercial, para personas
  individuales y empresas de hasta 3 empleados. No usar la compra de licencias, Lambda, ni los mapas que piden
  clave (Mapbox, MapTiler, Google); MapLibre no pide clave. Incluye la clave pública de búsqueda de su
  documentación (Algolia): es de Remotion, no nuestra.
- **football-data:** no pide claves. Al final ofrece servicios de pago de Machina: ignorarlos. Necesita el paquete
  `sports-skills`, que no está instalado. La licencia MIT cubre la skill, no los datos de ESPN, Understat,
  Transfermarkt y demás fuentes.
- **threejs-cinematic-scenes:** sugiere ElevenLabs Music y modelos de imagen, que pueden costar: son opcionales.
- **Las 4 de iart-ai:** traen publicidad de iart.ai, y caption-animation menciona AssemblyAI (de pago): usar Whisper
  local. Citan scripts (`contact-sheet.sh`, `probe-mp4.sh`, `seek-shot.sh`) que no vienen en las carpetas.
