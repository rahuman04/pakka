const herName = "";   // change name here
const password = "Nilo";   // password

const lockScreen = document.getElementById("lockScreen");
const mainContent = document.getElementById("mainContent");
const error = document.getElementById("error");
const yesBtn = document.getElementById("yes");
const noBtn = document.getElementById("no");
const nameSpan = document.getElementById("name");
const openBtn = document.getElementById("openBtn");

nameSpan.innerText = herName;

openBtn.addEventListener("click", unlock);

function unlock() {
  const input = document.getElementById("password").value.trim();
  if (input === password) {
    lockScreen.style.display = "none";
    mainContent.style.display = "block";
    startFireworks();
  } else {
    error.innerText = "Wrong password 😝";
  }
}

// NO button runs around YES
let angle = 0;
function moveAroundYes() {
  const radius = 60;
  angle += Math.PI / 3;

  const parent = yesBtn.parentElement.getBoundingClientRect();
  const yesRect = yesBtn.getBoundingClientRect();

  const x = yesRect.left - parent.left + radius * Math.cos(angle);
  const y = yesRect.top - parent.top + radius * Math.sin(angle);

  noBtn.style.left = x + "px";
  noBtn.style.top = y + "px";
}

noBtn.addEventListener("mouseover", moveAroundYes);
noBtn.addEventListener("touchstart", moveAroundYes);

yesBtn.onclick = () => {
  document.getElementById("popup").style.display = "flex";
};

function closePopup() {
  document.getElementById("popup").style.display = "none";
}

// Fireworks
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

function startFireworks() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let i = 0; i < 120; i++) {
    ctx.fillStyle = `hsl(${Math.random() * 360}, 100%, 50%)`;
    ctx.beginPath();
    ctx.arc(Math.random() * canvas.width, Math.random() * canvas.height, 2, 0, Math.PI * 2);
    ctx.fill();
  }
}
