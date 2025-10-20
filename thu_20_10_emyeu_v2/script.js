// Thư
const messageLines = [
  "Anh chúc em bé của anh 20/10 thật vui vẻ và ngày càng xinh đẹp nhất, chúc em tươi cười mỗi ngày, chúc em luôn hạnh phúc bên anh nhé!❤️",
  "Anh yêu em rất nhiều! Mong rằng chúng ta sẽ luôn bên nhau !❤️",
  "Anh sẽ luôn là người bảo vệ, che chở và yêu thương em suốt cuộc đời này.❤️",
  "Chúc em có một ngày 20/10 thật ý nghĩa và tràn đầy niềm vui!❤️",
  "Anh chúc em tất cả❤️",
  "Võ Minh Tâm❤️",
  "Anh Cảm Ơn Em Nguyễn Ngân Quỳnh ❤️"
];
// Gõ từng dòng thư
const letterEl = document.getElementById('letter');
function typeMessage(lines, idx = 0, charIdx = 0) {
  if (idx >= lines.length) return;
  const line = lines[idx];
  if (charIdx <= line.length) {
    letterEl.textContent = lines.slice(0, idx).join('\n') + (idx > 0 ? '\n' : '') + line.slice(0, charIdx);
    setTimeout(() => typeMessage(lines, idx, charIdx + 1), 35);
  } else {
    setTimeout(() => typeMessage(lines, idx + 1, 0), 500);
  }
}
function startTyping() {
  letterEl.textContent = '';
  typeMessage(messageLines, 0, 0);
}

// Ảnh chạy
const imgs = document.querySelectorAll('.slideshow img');
let cur = 0;
setInterval(() => {
  imgs[cur].classList.remove('active');
  cur = (cur + 1) % imgs.length;
  imgs[cur].classList.add('active');
}, 3000);

// Nhạc
const music = document.getElementById("bg-music");
let playing = false;
document.getElementById("toggle-music").addEventListener("click", () => {
  if (!playing) {
    music.play().catch(() => { });
    playing = true;
    document.getElementById("toggle-music").textContent = "🔈 Tắt nhạc";
  } else {
    music.pause();
    playing = false;
    document.getElementById("toggle-music").textContent = "▶️ Phát nhạc";
  }
});

// --- Hiệu ứng intro ---
const intro = document.getElementById('intro');
const main = document.getElementById('main-content');
const gift = document.getElementById('gift-box');
const envelope = document.getElementById('envelope');
const openText = document.getElementById('open-text');

// Bước 1: Nhấn hộp quà → hiện lá thư
gift.addEventListener('click', () => {
  gift.classList.add('hidden');
  envelope.classList.remove('hidden');
  openText.classList.remove('hidden');
});

// Bước 2: Nhấn vào lá thư → mở thư chính
envelope.addEventListener('click', () => {
  intro.classList.add('fade-out');
  setTimeout(() => {
    intro.classList.add('hidden');
    main.classList.remove('hidden');
    startTyping();
    music.play().catch(() => { });
    playing = true;
    document.getElementById("toggle-music").textContent = "🔈 Tắt nhạc";
  }, 1000);
});

// Hiện lại thư
document.getElementById('replay').addEventListener('click', startTyping);
