let score = 0;
let timeLeft = 10;
let level = 1;
let combo = 0;
let timer;
let lastTapTime = 0;
let highScore = localStorage.getItem("highScore") || 0;

document.getElementById("highScore").innerText =
  "🏆 High Score: " + highScore;

function startGame() {
  score = 0;
  level = 1;
  combo = 0;
  timeLeft = 10;

  document.getElementById("score").innerText = "🔥 0";
  document.getElementById("timer").innerText = "⏳ 10";
  document.getElementById("level").innerText = "Level: 1";
  document.getElementById("combo").innerText = "⚡ Combo: 0";

  clearInterval(timer);

  timer = setInterval(() => {
    timeLeft--;
    document.getElementById("timer").innerText =
      "⏳ " + timeLeft;

    if (timeLeft <= 0) {
      clearInterval(timer);
      endGame();
    }
  }, 1000);
}

function endGame() {
  if (score > highScore) {
    highScore = score;
    localStorage.setItem("highScore", highScore);
  }

  alert("🔥 Game Over!\nScore: " + score);

  document.getElementById("highScore").innerText =
    "🏆 High Score: " + highScore;
}

document.getElementById("tapBtn").addEventListener("click", function () {

  if (timeLeft > 0) {

    let currentTime = new Date().getTime();

    if (currentTime - lastTapTime < 500) {
      combo++;
      score += 2; 
    } else {
      combo = 0;
      score += 1;
    }

    lastTapTime = currentTime;

    document.getElementById("score").innerText =
      "🔥 " + score;

    document.getElementById("combo").innerText =
      "⚡ Combo: " + combo;

    if (score > level * 20) {
      level++;
      timeLeft = 8;
      document.getElementById("level").innerText =
        "Level: " + level;
    }

    moveButton();
    document.getElementById("tapSound").play();
  }
});

function moveButton() {
  const btn = document.getElementById("tapBtn");
  const x = Math.random() * (window.innerWidth - 150);
  const y = Math.random() * (window.innerHeight - 150);

  btn.style.position = "absolute";
  btn.style.left = x + "px";
  btn.style.top = y + "px";
}