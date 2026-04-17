// File JavaScript cho trang CLB Toán Tin

const rollBtn = document.getElementById("rollBtn");
const dice = document.getElementById("dice");
const result = document.getElementById("result");
const scene = document.querySelector(".scene");
const startPoint = "translateY(0)";
const landPoint = "translateY(0)";
const throwDuration = 1050;

const faceRotation = {
  1: { x: 0, y: 0 },
  2: { x: 90, y: 0 },
  3: { x: 0, y: -90 },
  4: { x: 0, y: 90 },
  5: { x: -90, y: 0 },
  6: { x: 0, y: 180 },
};

const gameLinks = {
  1: { name: "Tháp Hà Nội", href: "../html/game1.html" },
  2: { name: "Xếp hình khối gỗ", href: "../html/game2.html" },
  3: { name: "Sudoku", href: "../html/game3.html" },
  4: { name: "Que diêm thú vị", href: "../html/game4.html" },
  5: { name: "Khám phá mê cung", href: "../html/game5.html" },
  6: { name: "Tìm số bí ẩn", href: "../html/game6.html" },
};

let currentFace = 1;
let isFirstRoll = true;

function rollDice() {
  if (isFirstRoll) {
    document.querySelector(".face.front").textContent = "1";
    document.querySelector(".face.back").textContent = "6";
    document.querySelector(".face.right").textContent = "3";
    document.querySelector(".face.left").textContent = "4";
    document.querySelector(".face.top").textContent = "5";
    document.querySelector(".face.bottom").textContent = "2";
    isFirstRoll = false;
  }
  const face = Math.floor(Math.random() * 6) + 1;
  const target = faceRotation[face];
  const game = gameLinks[face];

  const currentTarget = faceRotation[currentFace];
  dice.style.transition = "none";
  dice.style.transform = `rotateX(${currentTarget.x}deg) rotateY(${currentTarget.y}deg)`;
  void dice.offsetWidth;
  dice.style.transition = "";

  const spinX = 720 + target.x;
  const spinY = 1080 + target.y;

  rollBtn.disabled = true;
  result.textContent = "Đang tung xúc xắc...";
  scene.style.transform = startPoint;
  scene.classList.remove("throwing");
  void scene.offsetWidth;
  scene.classList.add("throwing");
  dice.style.transform = `rotateX(${spinX}deg) rotateY(${spinY}deg)`;
  currentFace = face;

  setTimeout(() => {
    scene.classList.remove("throwing");
    scene.style.transform = landPoint;
    rollBtn.disabled = false;
    result.innerHTML = `Mặt ${face}: <a class="game-link" href="${game.href}">Vào trò ${game.name}</a>`;
  }, throwDuration);
}

rollBtn.addEventListener("click", rollDice);
