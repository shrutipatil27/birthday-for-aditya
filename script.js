// Scroll-in animations
const revealItems = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
revealItems.forEach((item) => observer.observe(item));

// Background music: browsers require a visitor action before audio can play.
const music = document.getElementById("backgroundMusic");
const musicToggle = document.getElementById("musicToggle");
const musicLabel = document.getElementById("musicLabel");

musicToggle.addEventListener("click", async () => {
  if (music.paused) {
    try {
      await music.play();
      musicToggle.classList.add("playing");
      musicToggle.setAttribute("aria-pressed", "true");
      musicLabel.textContent = "Pause our song";
    } catch (error) {
      musicLabel.textContent = "Check audio/music.mp3.mp3";
      console.warn("Music could not play. Check that audio/music.mp3.mp3 exists and is a valid MP3.", error);
    }
  } else {
    music.pause();
    musicToggle.classList.remove("playing");
    musicToggle.setAttribute("aria-pressed", "false");
    musicLabel.textContent = "Play our song";
  }
});

// Final surprise
const surpriseButton = document.getElementById("surpriseButton");
const finalMessage = document.getElementById("finalMessage");
surpriseButton.addEventListener("click", () => {
  const isOpen = !finalMessage.hidden;
  finalMessage.hidden = isOpen;
  surpriseButton.setAttribute("aria-expanded", String(!isOpen));
  surpriseButton.querySelector(".button-caption").textContent =
    isOpen ? "Open your final surprise" : "Your surprise is open ♡";
  if (!isOpen) {
    finalMessage.scrollIntoView({ behavior: "smooth", block: "center" });
    burstHearts();
  }
});

// Small floating hearts when the final message opens
function burstHearts() {
  const container = document.querySelector(".floating-hearts");
  for (let i = 0; i < 18; i++) {
    const heart = document.createElement("span");
    heart.className = "heart";
    heart.textContent = Math.random() > 0.5 ? "♡" : "♥";
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.animationDuration = `${3 + Math.random() * 3}s`;
    heart.style.fontSize = `${14 + Math.random() * 18}px`;
    container.appendChild(heart);
    heart.addEventListener("animationend", () => heart.remove());
  }
}
