# Treino Casal PWA

Aplicação web (PWA) para acompanhar um plano de treino semanal em conjunto, com separação de exercícios compartilhados e exercícios exclusivos por pessoa.

## Visão geral

O app foi feito para uso mobile-first, com foco em consulta rápida durante o treino.
Cada dia mostra:

- exercícios `Juntos`
- exercícios `Só Daniel`
- exercícios `Só Liv`
- cardio do dia (quando houver)
- links de vídeo por exercício (YouTube)

Além disso, o app salva o último dia aberto no navegador e permite instalação como aplicativo (Android/iOS).

## Funcionalidades atuais

- Navegação por abas de dia (`Seg` a `Sex`) com foco muscular.
- Cards de exercício com:
  - nome
  - dica de execução
  - séries, repetições e descanso
  - link para vídeo explicativo
- Suporte a repetições diferentes por participante via `repsByParticipant`.
- Banner do plano com participantes e informações gerais.
- Toast de instalação PWA:
  - captura `beforeinstallprompt` (Android/Chrome e compatíveis)
  - instrução específica para instalação manual no iOS/Safari
- Persistência de estado em `localStorage` (`treino-pwa-day`).
- Service Worker com atualização automática (`registerType: autoUpdate`) e cache de assets estáticos.

## Stack

- React 18
- Vite 5
- `vite-plugin-pwa` (Workbox)
- Dados em JSON local (`src/data`)

## Como rodar localmente

### Requisitos

- Node.js 18+ (recomendado)
- npm

### Comandos

```bash
npm install
npm run dev
```

Build de produção:

```bash
npm run build
npm run preview
```

## Estrutura do projeto

```text
src/
  components/
    DayTabs.jsx
    ProfileBanner.jsx
    TrainingDay.jsx
  data/
    trainingDatabase.json
    exerciseDatabase.json
  App.jsx
  main.jsx
  styles.css
public/
  icons/
vite.config.js
```

## Como editar o plano de treino

O conteúdo do app vem de dois arquivos:

- `src/data/exerciseDatabase.json`: catálogo de exercícios.
- `src/data/trainingDatabase.json`: organização semanal e lista de exercícios por dia.

### Fluxo recomendado

1. Crie/edite um exercício em `exerciseDatabase.json`.
2. Referencie o `id` dele no dia correspondente em `trainingDatabase.json`.

### Campos principais do exercício

- `id`: identificador único usado no plano semanal.
- `name`: nome exibido no card.
- `tip`: dica curta de execução.
- `sets`: séries (ex.: `3x`).
- `reps` ou `repsByParticipant`:
  - `reps`: mesma repetição para todos.
  - `repsByParticipant`: repetição diferente por pessoa (`daniel` e `liv`).
- `rest`: descanso (ex.: `60s`).
- `who`: `shared`, `daniel` ou `liv`.
- `videoUrl` (opcional): link para vídeo explicativo.

## PWA e instalação

- Manifesto configurado em `vite.config.js`.
- Ícones em `public/icons` e `icons`.
- Registro do service worker em `src/main.jsx` com `registerSW({ immediate: true })`.
- Para testar instalação:
  - gere build (`npm run build`)
  - sirva com `npm run preview`
  - abra em navegador compatível e use "Adicionar à tela inicial"

## Observações

- O componente `src/components/PersonToggle.jsx` existe no projeto, mas não está sendo usado no fluxo atual da interface.
