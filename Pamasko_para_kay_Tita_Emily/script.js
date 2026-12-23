const music = document.getElementById("christmasMusic");
const musicButton = document.getElementById("musicButton");
const musicLabel = document.getElementById("musicLabel");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
music.volume = .48;
let musicChoiceMade = false;
let letterOpened = false;

function updateMusic() {
  const playing = !music.paused;
  musicButton.setAttribute("aria-pressed", String(playing));
  musicLabel.textContent = playing ? "Pause music" : "Play music";
}
async function playMusic() {
  try { await music.play(); } catch (_) { /* User can try the music control again. */ }
  updateMusic();
}
musicButton.addEventListener("click", () => {
  musicChoiceMade = true;
  if (music.paused) playMusic();
  else music.pause();
});
music.addEventListener("play", updateMusic);
music.addEventListener("pause", updateMusic);

function reveal(button, element, openText, closeText) {
  const willOpen = element.hidden;
  element.hidden = !willOpen;
  button.setAttribute("aria-expanded", String(willOpen));
  button.innerHTML = willOpen ? closeText : openText;
  if (willOpen) {
    window.setTimeout(() => element.scrollIntoView({behavior: reducedMotion ? "auto" : "smooth", block: "start"}), 90);
  }
  return willOpen;
}
const openLetter = document.getElementById("openLetter");
const letter = document.getElementById("letter");
openLetter.addEventListener("click", () => {
  const didOpen = reveal(openLetter, letter, 'Open my Christmas letter <span aria-hidden="true">↗</span>', 'Close my Christmas letter <span aria-hidden="true">×</span>');
  if (didOpen && !letterOpened) {
    letterOpened = true;
    if (!musicChoiceMade && music.paused) playMusic();
  }
});
const openGift = document.getElementById("openGift");
const giftMessage = document.getElementById("giftMessage");
openGift.addEventListener("click", () => {
  if (reveal(openGift, giftMessage, 'Buksan ang P.S. <span aria-hidden="true">🎁</span>', 'Itago ang P.S. <span aria-hidden="true">💌</span>')) confetti();
});
function confetti() {
  if (reducedMotion) return;
  const colors = ["#bf474d","#e8bf6b","#f9e7c6","#7db68b","#d58c69"];
  for (let i = 0; i < 65; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti";
    piece.setAttribute("aria-hidden","true");
    const styles = {
      "--x": Math.random()*100+"vw", "--w": 5+Math.random()*5+"px", "--h": 8+Math.random()*10+"px",
      "--c": colors[i%colors.length], "--time": 1.8+Math.random()*1.9+"s", "--delay": Math.random()*.4+"s",
      "--r": 200+Math.random()*800+"deg", "--dx": -90+Math.random()*180+"px"
    };
    for (const [key,value] of Object.entries(styles)) piece.style.setProperty(key,value);
    document.body.appendChild(piece);
    piece.addEventListener("animationend", () => piece.remove(), {once:true});
    setTimeout(()=>piece.remove(), 5000);
  }
}
document.getElementById("celebrate").addEventListener("click", confetti);
if (!reducedMotion) {
  const snow = document.getElementById("snow");
  for (let i = 0; i < 40; i++) {
    const flake = document.createElement("i");
    flake.className = "flake";
    flake.style.left = Math.random()*100+"%";
    flake.style.setProperty("--s", 1.6+Math.random()*4+"px");
    flake.style.setProperty("--o", .2+Math.random()*.5);
    flake.style.setProperty("--t", 7+Math.random()*10+"s");
    flake.style.setProperty("--d", -Math.random()*14+"s");
    flake.style.setProperty("--drift", -35+Math.random()*70+"px");
    snow.appendChild(flake);
  }
}
