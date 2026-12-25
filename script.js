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
