// Jogo de Adivinhação
// Regras principais implementadas conforme enunciado.

(() => {
  let secretNumber;
  const maxAttempts = 10;
  let attemptsLeft = maxAttempts;

  const guessInput = document.getElementById("guess");
  const guessBtn = document.getElementById("guessBtn");
  const messageEl = document.getElementById("message");
  const attemptsEl = document.getElementById("attempts");
  const maxAttemptsEl = document.getElementById("maxAttempts");

  function initGame() {
    secretNumber = Math.floor(Math.random() * 100) + 1; // 1..100
    attemptsLeft = maxAttempts;
    maxAttemptsEl.textContent = String(maxAttempts);
    updateAttempts();
    showMessage('Digite seu palpite e clique em "Chutar".', "hint");
    guessInput.value = "";
    guessInput.disabled = false;
    guessBtn.disabled = false;
    guessInput.focus();
  }

  function showMessage(text, type = "") {
    messageEl.textContent = text;
    messageEl.className = "message" + (type ? " " + type : "");
  }

  function updateAttempts() {
    attemptsEl.textContent = `Tentativas restantes: ${attemptsLeft}`;
  }

  function endGame(win) {
    guessInput.disabled = true;
    guessBtn.disabled = true;
    if (win) {
      showMessage("Você acertou! 🎉", "success");
    } else {
      showMessage(`Você perdeu! O número secreto era ${secretNumber}.`, "error");
    }
  }

  function handleGuess() {
    const raw = guessInput.value.trim();
    const guess = parseInt(raw, 10);

    // Validação
    if (Number.isNaN(guess)) {
      showMessage("Por favor, digite um número válido.", "error");
      return;
    }
    if (guess < 1 || guess > 100) {
      showMessage("O palpite deve estar entre 1 e 100.", "error");
      return;
    }

    // Comparação
    if (guess === secretNumber) {
      endGame(true);
      return;
    }

    attemptsLeft -= 1;

    if (attemptsLeft <= 0) {
      updateAttempts();
      endGame(false);
      return;
    }

    if (guess < secretNumber) {
      showMessage("O número secreto é maior.", "hint");
    } else {
      showMessage("O número secreto é menor.", "hint");
    }

    updateAttempts();
    guessInput.focus();
    guessInput.select();
  }

  // Eventos
  guessBtn.addEventListener("click", handleGuess);
  guessInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      handleGuess();
    }
  });

  // Inicialização ao carregar
  window.addEventListener("DOMContentLoaded", initGame);
})();