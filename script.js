// ---------------------- 💌 MAIN PAGE FUNCTIONS ---------------------- //

// Reveal the memories section
function revealSurprise() {
  const surprise = document.getElementById('surprise');
  surprise.classList.remove('hidden');
  alert("💌 Surprise! Cancel and  Scroll down to see your memories!");

  // Optional: play background music with fade-in
  const music = document.getElementById('bg-music');
  if (music) {
    music.volume = 0;
    music.play();
    let vol = 0;
    const fade = setInterval(() => {
      if (vol < 1) {
        vol += 0.05;
        music.volume = vol;
      } else {
        clearInterval(fade);
      }
    }, 200);
  }
}
const puzzle = document.getElementById("puzzle");
let tiles = [];

function initPuzzle() {
  tiles = [];
  for (let i = 0; i < 9; i++) {
    const tile = document.createElement("div");
    tile.classList.add("tile");
    tile.style.backgroundPosition = `-${(i % 3) * 120}px -${Math.floor(i / 3) * 120}px`;
    tile.dataset.index = i;
    tile.addEventListener("click", () => moveTile(i));
    tiles.push(tile);
  }
  shuffle();
}

function shuffle() {
  puzzle.innerHTML = "";
  const shuffled = [...tiles].sort(() => Math.random() - 0.5);
  shuffled.forEach(t => puzzle.appendChild(t));
}

function moveTile(index) {
  // Swap clicked tile with last tile (simple demo move)
  let emptyIndex = 8; // last piece slot
  const clickedTile = tiles[index];
  const emptyTile = tiles[emptyIndex];

  let temp = clickedTile.style.backgroundPosition;
  clickedTile.style.backgroundPosition = emptyTile.style.backgroundPosition;
  emptyTile.style.backgroundPosition = temp;
}

// Reveal surprise message
function revealMessage() {
  const msg = document.getElementById("message");
  msg.textContent = "check your bag for 🎁";
  msg.style.opacity = 1;
}

// Floating hearts animation
const canvas = document.getElementById("hearts");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let hearts = [];
function Heart(x, y, size, speed) {
  this.x = x; this.y = y; this.size = size; this.speed = speed;
}
function drawHeart(h) {
  ctx.font = `${h.size}px Arial`;
  ctx.fillStyle = "rgba(253, 253, 253, 0.7)";
  ctx.fillText("❤", h.x, h.y);
}
function animateHearts() {
  ctx.clearRect(0,0,canvas.width,canvas.height);
  hearts.forEach(h => {
    h.y -= h.speed;
    drawHeart(h);
  });
  hearts = hearts.filter(h => h.y > -20);
  requestAnimationFrame(animateHearts);
}
setInterval(() => {
  hearts.push(new Heart(Math.random()*canvas.width, canvas.height, 20+Math.random()*20, 1+Math.random()*2));
}, 500);
animateHearts();

initPuzzle();
