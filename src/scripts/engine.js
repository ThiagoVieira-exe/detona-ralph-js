const state = {
  view: {
    squares: document.querySelectorAll(".square"),
    timeLeft: document.querySelector("#time-left"),
    score: document.querySelector("#score"),
    lives: document.querySelector("#lives"),
    startScreen: document.querySelector("#start-screen"),
    gameOverScreen: document.querySelector("#game-over-screen"),
    finalScore: document.querySelector("#final-score"),
    playBtn: document.querySelector("#play-btn"),
    restartBtn: document.querySelector("#restart-btn"),
  },

  values: {
    gameVelocity: 1000, // ms entre aparições do Ralph
    hitPosition: null,
    result: 0,
    currentTime: 60,
    lifePoints: 3,
    gameRunning: false, // evita interações antes do jogo iniciar
  },

  actions: {
    timerId: null,
    countDownTimerId: null,
  },
};

/* ─── Contagem regressiva ──────────────────── */
function countDown() {
  state.values.currentTime--;
  state.view.timeLeft.textContent = state.values.currentTime;

  // Pisca o timer quando restam poucos segundos
  if (state.values.currentTime <= 10) {
    state.view.timeLeft.style.color = "#ff4444";
  }

  if (state.values.currentTime <= 0) {
    endGame();
  }
}

/* ─── Som de acerto ────────────────────────── */
function playSound(audioName) {
  const audio = new Audio(`./src/audios/${audioName}.m4a`);
  audio.volume = 0.2;
  audio.play();
}

/* ─── Move o Ralph para um quadrado aleatório ─ */
function randomSquare() {
  state.view.squares.forEach((square) => square.classList.remove("enemy"));

  const randomIndex = Math.floor(Math.random() * 9);
  const targetSquare = state.view.squares[randomIndex];
  targetSquare.classList.add("enemy");
  state.values.hitPosition = targetSquare.id;
}

/* ─── Aumenta dificuldade conforme pontuação ── */
function updateDifficulty() {
  // A cada 3 pontos, reduz o intervalo em 100ms (mínimo: 300ms)
  const newVelocity = Math.max(
    300,
    1000 - Math.floor(state.values.result / 3) * 100
  );

  if (newVelocity !== state.values.gameVelocity) {
    state.values.gameVelocity = newVelocity;
    clearInterval(state.actions.timerId);
    state.actions.timerId = setInterval(randomSquare, state.values.gameVelocity);
  }
}

/* ─── Listeners de clique nos quadrados ─────── */
function addListenerHitBox() {
  state.view.squares.forEach((square) => {
    square.addEventListener("mousedown", () => {
      // Ignora cliques enquanto o jogo não estiver rodando
      if (!state.values.gameRunning) return;

      if (square.id === state.values.hitPosition) {
        // Acerto!
        state.values.result++;
        state.view.score.textContent = state.values.result;
        state.values.hitPosition = null;
        playSound("hit");
        updateDifficulty();
      } else {
        // Erro: perde uma vida
        state.values.lifePoints--;
        state.view.lives.textContent = `x${state.values.lifePoints}`;

        if (state.values.lifePoints <= 0) {
          endGame();
        }
      }
    });
  });
}

/* ─── Fim de jogo ───────────────────────────── */
function endGame() {
  state.values.gameRunning = false;

  clearInterval(state.actions.countDownTimerId);
  clearInterval(state.actions.timerId);

  // Remove o Ralph de todos os quadrados
  state.view.squares.forEach((square) => square.classList.remove("enemy"));

  // Exibe tela de Game Over estilizada
  state.view.finalScore.textContent = state.values.result;
  state.view.gameOverScreen.classList.remove("hidden");
}

/* ─── Reseta valores para uma nova partida ──── */
function resetValues() {
  state.values.result = 0;
  state.values.currentTime = 60;
  state.values.lifePoints = 3;
  state.values.gameVelocity = 1000;
  state.values.hitPosition = null;
  state.values.gameRunning = false;

  state.view.score.textContent = "0";
  state.view.timeLeft.textContent = "60";
  state.view.lives.textContent = "x3";
  state.view.timeLeft.style.color = ""; // reseta cor do timer

  state.view.squares.forEach((square) => square.classList.remove("enemy"));
}

/* ─── Inicia / reinicia o jogo ──────────────── */
function startGame() {
  // Esconde ambas as telas de sobreposição
  state.view.startScreen.classList.add("hidden");
  state.view.gameOverScreen.classList.add("hidden");

  // Limpa intervals residuais (segurança ao reiniciar)
  clearInterval(state.actions.timerId);
  clearInterval(state.actions.countDownTimerId);

  resetValues();

  state.values.gameRunning = true;

  // Inicia loops usando gameVelocity
  state.actions.timerId = setInterval(randomSquare, state.values.gameVelocity);
  state.actions.countDownTimerId = setInterval(countDown, 1000);
}

/* ─── Inicialização ─────────────────────────── */
function initialize() {
  addListenerHitBox();
  state.view.playBtn.addEventListener("click", startGame);
  state.view.restartBtn.addEventListener("click", startGame);
}

initialize();
