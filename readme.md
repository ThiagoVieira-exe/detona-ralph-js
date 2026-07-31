# 🎮 Detona Ralph — JSGame

> Jogo estilo *Whack-a-Mole* com tema do filme **Detona Ralph**, desenvolvido com HTML, CSS e JavaScript puro.

---

## 🕹️ Como Jogar

1. Abra o arquivo `index.html` no seu navegador.
2. Clique em **▶ JOGAR** na tela de início.
3. Clique no quadrado onde o **Ralph aparecer** antes que ele suma.
4. Cada acerto vale **1 ponto** — cada erro custa **1 vida**.
5. O jogo termina quando o **tempo chegar a zero** ou você **perder todas as vidas**.

> ⚠️ A dificuldade aumenta automaticamente conforme sua pontuação cresce!

---

## ✨ Funcionalidades

- **Tela de início** com animação do Ralph e regras do jogo
- **Tela de Game Over** estilizada com pontuação final (sem `alert()`)
- **Sistema de pontuação** exibido em tempo real no HUD
- **Sistema de vidas** — 3 vidas por partida
- **Contagem regressiva** de 60 segundos com alerta visual nos últimos 10s
- **Dificuldade progressiva** — o Ralph aparece mais rápido a cada 3 pontos (velocidade mínima: 300ms)
- **Som de acerto** ao clicar no Ralph
- **Layout responsivo** — quadrados se adaptam a qualquer tamanho de tela
- **Botão Jogar Novamente** para reiniciar sem recarregar a página

---

## 🗂️ Estrutura do Projeto

```
detona-ralph/
├── index.html              # Estrutura do jogo (telas de início, game over e HUD)
├── readme.md
└── src/
    ├── audios/
    │   └── hit.m4a         # Som ao acertar o Ralph
    ├── images/
    │   ├── favicon.jpg     # Ícone da aba do navegador
    │   ├── player.png      # Ícone de vida no HUD
    │   ├── ralph.png       # Personagem principal
    │   └── wall.png        # Plano de fundo
    ├── scripts/
    │   └── engine.js       # Lógica completa do jogo
    └── styles/
        ├── reset.css       # Reset de estilos padrão
        └── main.css        # Estilos e animações do jogo
```

---

## 🛠️ Tecnologias

- **HTML5** — estrutura semântica e acessível
- **CSS3** — Flexbox, `clamp()` responsivo, animações com `@keyframes`
- **JavaScript (ES6+)** — lógica de jogo, manipulação de DOM e `setInterval`
- **Google Fonts** — fonte pixel art *Press Start 2P*

---

## ⚙️ Lógica de Dificuldade

O intervalo entre aparições do Ralph começa em **1000ms** e diminui **100ms a cada 3 pontos**, chegando ao mínimo de **300ms**:

| Pontuação | Velocidade |
|:---------:|:----------:|
| 0 – 2     | 1000ms     |
| 3 – 5     | 900ms      |
| 6 – 8     | 800ms      |
| ...       | ...        |
| ≥ 21      | 300ms      |

---

## 📚 Créditos

Desenvolvido como projeto educacional da **Digital Innovation One** — curso *Front-End do Zero*.  
Repositório original: [digitalinnovationone/jsgame-detona-ralph](https://github.com/digitalinnovationone/jsgame-detona-ralph)
