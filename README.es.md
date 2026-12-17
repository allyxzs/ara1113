# ARA 1113 · Apoyo de Movimiento Diario

[English](README.md) · [Português](README.pt-BR.md) · **Español**

![ARA 1113 Apoyo de Movimiento Diario demo](assets/demo.gif)

<img src="assets/logo.svg" alt="ARA 1113 logo" width="96" align="left">

**Pausas activas y estiramientos cortos para días quietos — práctico, suave y local.**

ARA 1113 ofrece apoyo práctico al movimiento diario: indica cuánto llevas sentado, cuándo fue tu última pausa, tus pasos, energía y rigidez (1–5) y cuántos minutos tienes ahora. Devuelve una puntuación de movimiento (0–100), un intervalo sugerido de pausa, cuándo toca la próxima, alertas suaves y una rutina de estiramiento que cabe en tus minutos disponibles. La página añade un temporizador con anillo de progreso. Todo se ejecuta en tu máquina: sin cuenta, sin telemetría, sin red externa, cero dependencias (solo biblioteca estándar de Node 22+).

<br clear="left">

![Página trilingüe](assets/print.png)

## Qué hace

- **Puntuación de movimiento (0–100)** — pasos (40 pts), pausas hechas (30), rigidez (15) y energía (15), en franjas activo / en movimiento / bajo / muy quieto.
- **Ritmo de pausas** — intervalo sugerido de 25, 30 o 45 minutos según tiempo sentado y rigidez, más los minutos hasta la próxima pausa.
- **Estiramiento que cabe** — ocho estiramientos suaves ordenados para tu día, ajustados a los minutos que realmente tienes.
- **Página con temporizador** — panel oscuro cian/lima con anillo de progreso, píldoras de estiramiento y duración, iniciar/pausar/reiniciar.
- **Interfaz trilingüe** — UI completa en inglés (predeterminado), portugués y español, con selector EN/PT/ES visible y preferencia guardada.

![Gráfico generado por el agente](assets/grafico.svg)

## Ejemplo real (demo determinista)

```console
$ ./bin/ara1113 demo
ARA 1113 Daily Movement Support — demo (fictional day) (2026-12-17)
Movement score: 43/100 (low) · Break every 25 min · Next break in 0 min
Stretch routine (285s, 4 stretches):
  - walk 120s (easy)
  - neck 60s (both)
  - shoulders 60s (gentle)
  - back 45s (posture)
Gentle alerts:
  [high] long_sitting
  [medium] high_stiffness
General movement support only — not medical advice. Stop if something hurts.
```

Analiza tu propia entrada desde un archivo JSON (ver `exemplo/dia.json`):

```console
$ ./bin/ara1113 analyze exemplo/dia.json
```

## Cómo ejecutarlo

```console
$ ./bin/ara1113 serve
```

Luego abre http://127.0.0.1:11130 — interfaz completa en inglés (predeterminado), portugués y español, con selector EN/PT/ES visible y preferencia guardada en `localStorage`.

## API local

- `GET /api/health` → `{"ok":true,"agente":"ara1113","porta":11130}`
- `GET /api/demo` → break plan for the fictional demo day
- `POST /api/analyze` → JSON day in, break plan out (summary, routine items, alerts)

## Pruebas

```console
$ node --test tests/*.test.ts
$ make check
```

## Privacidad

Todo se ejecuta localmente en `127.0.0.1:11130`. Sin cuenta, sin telemetría, sin red externa, sin CDN, cero dependencias (solo biblioteca estándar de Node 22+). Tus datos nunca salen de tu máquina.

## Límites honestos

Esto es apoyo general al movimiento, **no es consejo médico, diagnóstico ni fisioterapia**. Muévete solo dentro de lo cómodo y detente si algo duele. Si hay dolor, mareo o una condición de salud, habla con un profesional de salud calificado. Las puntuaciones son heurísticas simples desde números autorreportados, no mediciones.

## Licencia

MIT © 2026 allyxzs. Ver [LICENSE](LICENSE).
