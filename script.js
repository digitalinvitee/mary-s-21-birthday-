// MUSIC PLAYER
const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");
const playBtn = document.getElementById("playBtn");

function toggleMusic() {
  if (!music) return;

  if (music.paused) {
    music.play().then(() => {
      if (musicBtn) {
        musicBtn.classList.add("active");
        musicBtn.textContent = "❚❚";
      }

      if (playBtn) {
        playBtn.textContent = "Pause Music ♥";
      }
    }).catch(() => {
      alert("Please tap again to play music ♥");
    });
  } else {
    music.pause();

    if (musicBtn) {
      musicBtn.classList.remove("active");
      musicBtn.textContent = "♫";
    }

    if (playBtn) {
      playBtn.textContent = "Play Music ♥";
    }
  }
}

if (musicBtn) {
  musicBtn.addEventListener("click", toggleMusic);
}

if (playBtn) {
  playBtn.addEventListener("click", toggleMusic);
}


// RSVP FORM
const rsvpForm = document.getElementById("rsvpForm");
const successMessage = document.getElementById("successMessage");

if (rsvpForm && successMessage) {
  rsvpForm.addEventListener("submit", function (e) {
    e.preventDefault();

    successMessage.classList.add("show");
    rsvpForm.reset();

    setTimeout(() => {
      successMessage.classList.remove("show");
    }, 4000);
  });
}


// COUNTDOWN TIMER
const eventDate = new Date("November 15, 2026 20:00:00").getTime();

const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");

function updateCountdown() {
  if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;

  const now = new Date().getTime();
  const distance = eventDate - now;

  if (distance <= 0) {
    daysEl.textContent = "00";
    hoursEl.textContent = "00";
    minutesEl.textContent = "00";
    secondsEl.textContent = "00";
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor(
    (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
  );
  const minutes = Math.floor(
    (distance % (1000 * 60 * 60)) / (1000 * 60)
  );
  const seconds = Math.floor(
    (distance % (1000 * 60)) / 1000
  );

  daysEl.textContent = String(days).padStart(2, "0");
  hoursEl.textContent = String(hours).padStart(2, "0");
  minutesEl.textContent = String(minutes).padStart(2, "0");
  secondsEl.textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);


// SOFT SCROLL REVEAL
const revealItems = document.querySelectorAll(
  ".hero-text, .hero-photo, .detail-card, .photo-strip img, .soundtrack-box, .rsvp-form-box, .note-box"
);

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
        }
      });
    },
    {
      threshold: 0.15,
    }
  );

  revealItems.forEach((item) => {
    item.classList.add("reveal");
    revealObserver.observe(item);
  });
} else {
  revealItems.forEach((item) => {
    item.classList.add("show");
  });
}