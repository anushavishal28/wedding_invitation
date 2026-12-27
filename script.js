"use strict";

document.documentElement.classList.add("js");

const musicToggle = document.getElementById("musicToggle");
const musicLabel = document.getElementById("musicLabel");
const backgroundMusic = document.getElementById("backgroundMusic");
const liveStatus = document.getElementById("liveStatus");
let statusTimeout;

function showStatus(message) {
  if (!liveStatus) return;
  liveStatus.textContent = message;
  window.clearTimeout(statusTimeout);
  statusTimeout = window.setTimeout(() => {
    liveStatus.textContent = "";
  }, 6000);
}

function updateMusicLabel() {
  if (!backgroundMusic || !musicLabel || !musicToggle) return;
  const isPlaying = !backgroundMusic.paused;
  musicLabel.textContent = isPlaying ? "Pause music" : "Play music";
  musicToggle.setAttribute("aria-pressed", String(isPlaying));
}

if (musicToggle && backgroundMusic && musicLabel) {
  musicToggle.addEventListener("click", async () => {
    if (!backgroundMusic.paused) {
      backgroundMusic.pause();
      updateMusicLabel();
      return;
    }

    try {
      await backgroundMusic.play();
      if (liveStatus) liveStatus.textContent = "";
      updateMusicLabel();
    } catch (error) {
      updateMusicLabel();
      showStatus(error.name === "NotAllowedError"
        ? "Tap the music button again to allow playback."
        : "Music could not be played. Check that the MP3 file is available.");
    }
  });
}
const weddingDate = new Date("2027-02-28T10:05:00+05:30").getTime();

function updateCountdown() {
    const now = new Date().getTime();
    const difference = weddingDate - now;

    if (difference <= 0) {
        document.querySelector(".photo-countdown").innerHTML =
            "The Wedding Day is Here! ❤️";
        return;
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((difference / (1000 * 60)) % 60);
    const seconds = Math.floor((difference / 1000) % 60);

    document.getElementById("days").textContent = days;
    document.getElementById("hours").textContent = hours;
    document.getElementById("minutes").textContent = minutes;
    document.getElementById("seconds").textContent = seconds;
}

updateCountdown();
setInterval(updateCountdown, 1000);