# ARA 1113 · Apoio de Movimento Diário

[English](README.md) · **Português** · [Español](README.es.md)

![ARA 1113 Apoio de Movimento Diário demo](assets/demo.gif)

<img src="assets/logo.svg" alt="ARA 1113 logo" width="96" align="left">

**Pausas ativas e alongamentos curtos para dias parados — prático, gentil e local.**

O ARA 1113 oferece suporte prático ao movimento diário: informe há quanto tempo está sentado, quando foi a última pausa, seus passos, energia e rigidez (1–5) e quantos minutos tem agora. Ele devolve uma pontuação de movimento (0–100), um intervalo sugerido de pausa, quando vence a próxima, alertas gentis e uma rotina de alongamento que cabe nos minutos disponíveis. A página traz um timer de alongamento com anel de progresso. Tudo roda na sua máquina: sem conta, sem telemetria, sem rede externa, zero dependências (só biblioteca padrão do Node 22+).

<br clear="left">

![Página trilíngue](assets/print.png)

## O que faz

- **Pontuação de movimento (0–100)** — passos (40 pts), pausas feitas (30), rigidez (15) e energia (15), em faixas ativo / em movimento / baixo / muito parado.
- **Ritmo de pausas** — intervalo sugerido de 25, 30 ou 45 minutos a partir do tempo sentado e da rigidez, mais os minutos até a próxima pausa.
- **Alongamento que cabe** — oito alongamentos gentis ordenados para o seu dia, encaixados nos minutos que você realmente tem.
- **Página com timer** — dashboard escuro ciano/lima com anel de progresso, pílulas de alongamento e duração, iniciar/pausar/reiniciar.
- **Interface trilíngue** — UI completa em inglês (padrão), português e espanhol, com seletor EN/PT/ES visível e preferência salva.

![Gráfico gerado pelo agente](assets/grafico.svg)

## Exemplo real (demo determinística)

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

Analise sua própria entrada a partir de um arquivo JSON (veja `exemplo/dia.json`):

```console
$ ./bin/ara1113 analyze exemplo/dia.json
```

## Como rodar

```console
$ ./bin/ara1113 serve
```

Depois abra http://127.0.0.1:11130 — interface completa em inglês (padrão), português e espanhol, com seletor EN/PT/ES visível e preferência salva em `localStorage`.

## API local

- `GET /api/health` → `{"ok":true,"agente":"ara1113","porta":11130}`
- `GET /api/demo` → break plan for the fictional demo day
- `POST /api/analyze` → JSON day in, break plan out (summary, routine items, alerts)

## Testes

```console
$ node --test tests/*.test.ts
$ make check
```

## Privacidade

Tudo roda localmente em `127.0.0.1:11130`. Sem conta, sem telemetria, sem rede externa, sem CDN, zero dependências (só biblioteca padrão do Node 22+). Seus dados nunca saem da sua máquina.

## Limites honestos

Isto é apoio geral ao movimento, **não é aconselhamento médico, diagnóstico nem fisioterapia**. Mexa-se só dentro do conforto e pare se algo doer. Se houver dor, tontura ou condição de saúde, fale com um profissional de saúde qualificado. As pontuações são heurísticas simples a partir de números autorrelatados, não medições.

## Licença

MIT © 2026 allyxzs. Veja [LICENSE](LICENSE).
