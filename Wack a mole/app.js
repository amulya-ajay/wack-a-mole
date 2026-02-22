let currMoleTile;
let currPlantTile;
let score = 0;
let gameOver = false;
let moleInterval, plantInterval;

window.onload = function () {
  setGame();
  document.getElementById("restartBtn").addEventListener("click", startCountdown);
};

function setGame() {
  document.getElementById("board").innerHTML = ""; // clear board

  for (let i = 0; i < 9; i++) {
    let tile = document.createElement("div");
    tile.id = i.toString();
    tile.addEventListener("click", selectTile);
    document.getElementById("board").appendChild(tile);
  }

  moleInterval = setInterval(setMole, 1000);
  plantInterval = setInterval(setPlant, 2000);
}

function getRandomTile() {
  return Math.floor(Math.random() * 9).toString();
}

function setMole() {
  if (gameOver) return;
  if (currMoleTile) currMoleTile.innerHTML = "";

  let mole = document.createElement("img");
  mole.src = "./monty-mole.png";

  let num = getRandomTile();
  if (currPlantTile && currPlantTile.id == num) return;

  currMoleTile = document.getElementById(num);
  currMoleTile.appendChild(mole);
}

function setPlant() {
  if (gameOver) return;
  if (currPlantTile) currPlantTile.innerHTML = "";

  let plant = document.createElement("img");
  plant.src = "./piranha-plant.png";

  let num = getRandomTile();
  if (currMoleTile && currMoleTile.id == num) return;

  currPlantTile = document.getElementById(num);
  currPlantTile.appendChild(plant);
}

function selectTile() {
  if (gameOver) return;

  if (this == currMoleTile) {
    score += 10;
    document.getElementById("score").innerText = score.toString();
  } else if (this == currPlantTile) {
    document.getElementById("score").innerText = "GAME OVER: " + score.toString();
    endGame();
  }
}

function endGame() {
  clearInterval(moleInterval);
  clearInterval(plantInterval);
  gameOver = true;
  document.getElementById("restartBtn").style.display = "inline-block"; // show restart button
}

function startCountdown() {
  document.getElementById("restartBtn").style.display = "none"; // hide button
  let countdown = 3;
  document.getElementById("countdown").innerText = countdown;

  let timer = setInterval(() => {
    countdown--;
    if (countdown > 0) {
      document.getElementById("countdown").innerText = countdown;
    } else {
      clearInterval(timer);
      document.getElementById("countdown").innerText = "";
      restartGame();
    }
  }, 1000);
}

function restartGame() {
  clearInterval(moleInterval);
  clearInterval(plantInterval);

  score = 0;
  gameOver = false;
  currMoleTile = null;
  currPlantTile = null;

  document.getElementById("score").innerText = "0";
  setGame();
}