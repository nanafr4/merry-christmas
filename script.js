
const envelope = document.getElementById("envelope");
const letter = document.getElementById("letter");

const openBtn = document.getElementById("openBtn");
const closeBtn = document.getElementById("closeBtn");
const instruction = document.getElementById("instruction");

let isOpen = false;
let busy = false;

const wait = ms =>
    new Promise(resolve => setTimeout(resolve, ms));

const nextFrame = () =>
    new Promise(resolve => requestAnimationFrame(resolve));

/* =========================
   OPEN LETTER
========================= */

async function openLetter() {
    if (isOpen || busy) return;

    busy = true;
    isOpen = true;

    openBtn.classList.add("hidden");
    instruction.innerText = "Enjoy reading your letter ♡";

    // 1. Buka flap
    envelope.classList.add("open");

    await wait(250);

    // 2. Surat naik keluar dari amplop
    letter.classList.add("pulling");

    await wait(1050);

    // 3. Ambil posisi surat setelah keluar
    const rect = letter.getBoundingClientRect();

    // Bekukan posisi surat agar tidak loncat
    letter.style.transition = "none";

    letter.classList.remove("pulling");
    letter.classList.add("reading");

    letter.style.top = rect.top + "px";
    letter.style.left = rect.left + "px";
    letter.style.width = rect.width + "px";
    letter.style.height = rect.height + "px";
    letter.style.transform = "none";

    letter.offsetHeight;

    await nextFrame();

    // 4. Surat membesar ke tengah
    letter.style.transition =
        "top 1s ease, left 1s ease, width 1s ease, height 1s ease";

    const targetWidth = Math.min(440, window.innerWidth * 0.88);
    const targetHeight = Math.min(520, window.innerHeight * 0.65);

    letter.style.top = "50%";
    letter.style.left = "50%";
    letter.style.width = targetWidth + "px";
    letter.style.height = targetHeight + "px";
    letter.style.transform = "translate(-50%, -50%)";

    await wait(1050);

    closeBtn.classList.remove("hidden");
    busy = false;
}

/* =========================
   CLOSE LETTER
========================= */

async function closeLetter() {
    if (!isOpen || busy) return;

    busy = true;
    isOpen = false;

    closeBtn.classList.add("hidden");
    instruction.innerText = "Sending warm Christmas wishes ♡";

    const env = envelope.getBoundingClientRect();

    // Ukuran asli surat
    const targetWidth = env.width * 0.88;
    const targetHeight = 180;

    // Posisi surat di dalam amplop
    const targetLeft = env.left + env.width * 0.06;
    const targetTop = env.bottom - 8 - targetHeight;

    // Posisi surat saat ini
    const current = letter.getBoundingClientRect();

    letter.style.transition = "none";

    letter.style.top = current.top + "px";
    letter.style.left = current.left + "px";
    letter.style.width = current.width + "px";
    letter.style.height = current.height + "px";
    letter.style.transform = "none";

    letter.classList.add("returning");

    letter.offsetHeight;

    await nextFrame();

    // 1. Surat mengecil dan kembali ke amplop
    letter.style.transition =
        "top 1s ease, left 1s ease, width 1s ease, height 1s ease";

    letter.style.top = targetTop + "px";
    letter.style.left = targetLeft + "px";
    letter.style.width = targetWidth + "px";
    letter.style.height = targetHeight + "px";

    await wait(1050);

    // 2. Kembalikan posisi CSS semula
    letter.classList.remove("reading", "returning", "pulling");

    letter.style.position = "";
    letter.style.top = "";
    letter.style.left = "";
    letter.style.width = "";
    letter.style.height = "";
    letter.style.transform = "";
    letter.style.transition = "";

    // 3. Tutup flap
    envelope.classList.remove("open");

    await wait(800);

    openBtn.classList.remove("hidden");

    instruction.innerText =
        "Tap the envelope to open your letter ♡";

    busy = false;
}

/* =========================
   BUTTON EVENTS
========================= */

openBtn.addEventListener("click", openLetter);
closeBtn.addEventListener("click", closeLetter);

envelope.addEventListener("click", () => {
    if (!isOpen && !busy) {
        openLetter();
    }
});

/* =========================
   SNOW ANIMATION
========================= */

const snow = document.getElementById("snow");

for (let i = 0; i < 55; i++) {
    const flake = document.createElement("span");

    flake.className = "snowflake";
    flake.innerHTML = "❄";

    flake.style.left = Math.random() * 100 + "%";
    flake.style.fontSize = (Math.random() * 10 + 8) + "px";
    flake.style.animationDuration = (Math.random() * 8 + 5) + "s";
    flake.style.animationDelay = Math.random() * 8 + "s";

    snow.appendChild(flake);
}