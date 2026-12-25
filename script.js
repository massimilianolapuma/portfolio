document.getElementById("year").textContent = new Date().getFullYear();

const video = document.getElementById("cubelite-video");
const playButton = document.querySelector("[data-play]");
const soundButton = document.querySelector("[data-sound]");

// Visitors who ask for less motion start the video themselves; a pause they choose is respected.
let wantsPlayback = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let touchesScreen = false;
let mostlyVisible = false;
// Set when the visitor starts the video while only a strip of it shows; lasts until it leaves the screen.
let startedByHand = false;

const applyPlayback = () => {
  if (wantsPlayback && (mostlyVisible || startedByHand)) video.play().catch(() => {});
  else video.pause();
};

const startByHand = () => {
  wantsPlayback = true;
  startedByHand = true;
  if (!touchesScreen) video.scrollIntoView({ block: "nearest", behavior: "instant" });
  applyPlayback();
};

// The label follows the real state, so it stays right when the browser refuses to play.
const updateLabel = () => {
  playButton.textContent = video.paused ? "Avvia video" : "Metti in pausa";
};
video.addEventListener("play", updateLabel);
video.addEventListener("pause", updateLabel);

playButton.addEventListener("click", () => {
  if (video.paused) {
    startByHand();
  } else {
    wantsPlayback = false;
    applyPlayback();
  }
});

soundButton.addEventListener("click", () => {
  video.muted = !video.muted;
  soundButton.textContent = video.muted ? "Attiva audio" : "Disattiva audio";
  soundButton.setAttribute("aria-pressed", String(!video.muted));
  if (!video.muted) startByHand();
});

// Play only while on screen: saves bandwidth and CPU, and the off-screen video falls silent.
new IntersectionObserver(
  (entries) => {
    const latest = entries.at(-1);
    touchesScreen = latest.isIntersecting;
    mostlyVisible = latest.intersectionRatio >= 0.4;
    if (!touchesScreen) startedByHand = false;
    applyPlayback();
  },
  { threshold: [0, 0.4] },
).observe(video);
