<p align="center"><img src="assets/demo.gif" alt="ARA 1837 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1837 logo" width="120"></p>

# ARA 1837 — Group Trip Coordinator

**Decisiones, gastos compartidos y puntos de encuentro — un tablero de reunión para todo el grupo.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1837/actions/workflows/ci.yml/badge.svg)

## Qué hace

ARA 1837 divide los gastos compartidos con justicia (quién pagó, quién debe a quién, transferencias mínimas de liquidación), resuelve decisiones del grupo por votos detectando empates y sigue la preparación de los puntos de encuentro.

- Interfaz oscura premium única, con metáfora, paleta y diseño propios
- Interfaz trilingüe EN (por defecto) / PT / ES con preferencia guardada
- CLI + API JSON local, demo sin conexión determinista, gráfico SVG del propio código
- Cero dependencias — solo biblioteca estándar

## Interfaz

![ARA 1837](assets/print.png)

## Gráfico generado por el propio código

![chart](assets/grafico.svg)

## Cómo ejecutar

Sin dependencias externas. Solo biblioteca estándar. (TypeScript)

```bash
./bin/ara1837 demo
./bin/ara1837 plan exemplo/group.json
./bin/ara1837 grafico assets/grafico.svg
./bin/ara1837 serve   # http://127.0.0.1:18370
make check
```

## Demo determinista

```text
ARA 1837 — Group Trip Coordinator (demo, 2026-12-18)
- Hotel · 480.00 paid by Ana · split 4 ways
- Meals · 132.00 paid by Bruno · split 4 ways
- Transport · 64.00 paid by Carla · split 4 ways
- Tickets · 96.00 paid by Diego · split 4 ways
- Decision · Dinner · Market dinner (3 votes)
- Meeting · Station clock 18:30 · 3/4 arrived
- Settle · Carla → Ana · 129.00
- Settle · Diego → Ana · 97.00
- Settle · Bruno → Ana · 61.00
score 90 · shared total 772.00 · per person 193.00 · 3 settlement transfers · meeting 75%
```

## Entrada de ejemplo

[`exemplo/group.json`](exemplo/group.json) — datos ficticios y fijos (fecha de referencia 2026-12-18), totalmente sin conexión.

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1837","porta":18370}` |
| GET | `/api/demo` | deterministic demo summary |
| POST | `/api/analyze` | analyze the JSON payload of `exemplo/group.json` |

## Pruebas

```bash
make test
make check   # tests + chart byte-for-byte diff + demo + example
```

## Privacidad

Funciona solo en `127.0.0.1`, sin conexión, sin telemetría, sin CDN y sin nube. Tus datos nunca salen de tu máquina. La interfaz es trilingüe (EN por defecto, PT, ES) con preferencia guardada en `localStorage`.

## Límites honestos

Esta es una calculadora local sobre números que tú escribes. **No** mueve dinero, no reserva nada y no reemplaza los acuerdos de tu grupo; los importes están en una sola moneda que tú eliges, con redondeo al céntimo.

## Licencia

MIT © 2026 allyxzs. See [LICENSE](LICENSE).
