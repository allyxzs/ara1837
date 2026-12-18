<p align="center"><img src="assets/demo.gif" alt="ARA 1837 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1837 logo" width="120"></p>

# ARA 1837 — Group Trip Coordinator

**Decisões, custos compartilhados e pontos de encontro — um quadro de reunião para o grupo inteiro.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1837/actions/workflows/ci.yml/badge.svg)

## O que faz

O ARA 1837 divide despesas compartilhadas com justiça (quem pagou, quem deve a quem, transferências mínimas de acerto), resolve decisões do grupo por votos detectando empates e acompanha a prontidão dos pontos de encontro.

- Interface escura premium única, com metáfora, paleta e layout próprios
- Interface trilíngue EN (padrão) / PT / ES com preferência salva
- CLI + API JSON local, demo offline determinística, gráfico SVG do próprio código
- Zero dependências — só biblioteca padrão

## Interface

![ARA 1837](assets/print.png)

## Gráfico gerado pelo próprio código

![chart](assets/grafico.svg)

## Como rodar

Sem dependências externas. Só biblioteca padrão. (TypeScript)

```bash
./bin/ara1837 demo
./bin/ara1837 plan exemplo/group.json
./bin/ara1837 grafico assets/grafico.svg
./bin/ara1837 serve   # http://127.0.0.1:18370
make check
```

## Demo determinística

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

## Entrada de exemplo

[`exemplo/group.json`](exemplo/group.json) — dados fictícios e fixos (data de referência 2026-12-18), totalmente offline.

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1837","porta":18370}` |
| GET | `/api/demo` | deterministic demo summary |
| POST | `/api/analyze` | analyze the JSON payload of `exemplo/group.json` |

## Testes

```bash
make test
make check   # tests + chart byte-for-byte diff + demo + example
```

## Privacidade

Roda só em `127.0.0.1`, offline, sem telemetria, sem CDN e sem nuvem. Seus dados nunca saem da sua máquina. A interface é trilíngue (EN padrão, PT, ES) com preferência salva em `localStorage`.

## Limites honestos

Esta é uma calculadora local sobre números que você digita. Ela **não** movimenta dinheiro, não reserva nada e não substitui os acordos do seu grupo; os valores estão em uma única moeda escolhida por você, com arredondamento ao centavo.

## Licença

MIT © 2026 allyxzs. See [LICENSE](LICENSE).
