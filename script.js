const loader = document.getElementById("loader");
const typedTitle = document.getElementById("typed-title");
const menuToggle = document.getElementById("menu-toggle");
const navList = document.getElementById("nav-list");
const bgParallax = document.querySelector(".bg-parallax");
const reveals = document.querySelectorAll(".reveal");

const audio = document.getElementById("bg-music");
const muteBtn = document.getElementById("mute-btn");
/** Fixed gentle level (no slider). */
const MUSIC_VOLUME = 0.35;

const titleText = "Bharatanatyam Invitation";

function typeTitle(text, speed = 75) {
  if (!typedTitle) return;
  let i = 0;
  const timer = setInterval(() => {
    typedTitle.textContent += text.charAt(i);
    i += 1;
    if (i >= text.length) {
      clearInterval(timer);
    }
  }, speed);
}

function handleReveal() {
  const trigger = window.innerHeight * 0.87;
  reveals.forEach((item) => {
    const top = item.getBoundingClientRect().top;
    if (top < trigger) {
      item.classList.add("show");
    }
  });
}

function setupParallax() {
  window.addEventListener("scroll", () => {
    const y = window.scrollY * 0.2;
    bgParallax.style.transform = `translateY(${y}px)`;
  });
}

function setupParticles() {
  const canvas = document.getElementById("particles-canvas");
  const ctx = canvas.getContext("2d");
  const particles = [];

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  class Particle {
    constructor() {
      this.reset();
      this.y = Math.random() * canvas.height;
    }

    reset() {
      this.x = Math.random() * canvas.width;
      this.y = canvas.height + Math.random() * 40;
      this.size = Math.random() * 2.6 + 0.6;
      this.speedY = Math.random() * 0.9 + 0.2;
      this.speedX = Math.random() * 0.4 - 0.2;
      this.alpha = Math.random() * 0.55 + 0.25;
    }

    update() {
      this.y -= this.speedY;
      this.x += this.speedX;
      if (this.y < -20 || this.x < -20 || this.x > canvas.width + 20) {
        this.reset();
      }
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(245, 200, 110, ${this.alpha})`;
      ctx.shadowBlur = 10;
      ctx.shadowColor = "rgba(255, 170, 80, 0.55)";
      ctx.fill();
      ctx.shadowBlur = 0;
    }
  }

  function initParticles() {
    const count = Math.floor((canvas.width * canvas.height) / 16000);
    particles.length = 0;
    for (let i = 0; i < count; i += 1) {
      particles.push(new Particle());
    }
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((particle) => {
      particle.update();
      particle.draw();
    });
    requestAnimationFrame(animate);
  }

  resize();
  initParticles();
  animate();

  window.addEventListener("resize", () => {
    resize();
    initParticles();
  });
}

function setupAudioControls() {
  audio.volume = MUSIC_VOLUME;

  muteBtn.addEventListener("click", () => {
    audio.muted = !audio.muted;
    muteBtn.textContent = audio.muted ? "Unmute" : "Mute";
  });

  // Start as soon as possible when the page opens (may succeed with autoplay-friendly policies).
  function tryStartMusic() {
    audio.volume = MUSIC_VOLUME;
    return audio.play();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      tryStartMusic().catch(() => {});
    });
  } else {
    tryStartMusic().catch(() => {});
  }

  // Many browsers block autoplay without a user gesture — first tap starts audio.
  const tryPlayOnce = () => {
    tryStartMusic().catch(() => {});
    window.removeEventListener("click", tryPlayOnce);
    window.removeEventListener("touchstart", tryPlayOnce);
    window.removeEventListener("keydown", tryPlayOnce);
  };
  window.addEventListener("click", tryPlayOnce);
  window.addEventListener("touchstart", tryPlayOnce);
  window.addEventListener("keydown", tryPlayOnce);
}

function setupProfileToggles() {
  const buttons = document.querySelectorAll(".read-more-btn");
  buttons.forEach((button) => {
    const textBlock = button.previousElementSibling;
    if (!textBlock || !textBlock.classList.contains("profile-text")) return;

    button.addEventListener("click", () => {
      const expanded = !textBlock.classList.contains("collapsed");
      textBlock.classList.toggle("collapsed");
      button.textContent = expanded ? "More" : "Less";
      button.setAttribute("aria-expanded", String(!expanded));
    });
  });
}

menuToggle.addEventListener("click", () => {
  navList.classList.toggle("open");
});

navList.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => navList.classList.remove("open"));
});

window.addEventListener("load", () => {
  loader.classList.add("hidden");
  // Retry music after full load (alongside HTML autoplay attribute).
  if (audio) {
    audio.volume = MUSIC_VOLUME;
    audio.play().catch(() => {});
  }
  setTimeout(() => {
    typeTitle(titleText);
  }, 350);
  handleReveal();
});

window.addEventListener("scroll", handleReveal);

setupParallax();
setupParticles();
setupAudioControls();
setupProfileToggles();
