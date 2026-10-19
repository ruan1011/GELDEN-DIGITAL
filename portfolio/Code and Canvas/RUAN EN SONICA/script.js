const enterBtn = document.getElementById("enterBtn");
const opening = document.getElementById("opening");
const envelope = document.getElementById("envelope");
const invitationCard = document.getElementById("invitationCard");

enterBtn.addEventListener("click", () => {
  document.body.classList.add("entered");
  setTimeout(() => {
    opening.scrollIntoView({ behavior: "smooth" });
  }, 250);
});

envelope.addEventListener("click", () => {
  envelope.classList.add("open");
  setTimeout(() => invitationCard.classList.add("open"), 350);
});

document.querySelectorAll(".card-link").forEach(link => {
  link.addEventListener("click", e => {
    e.stopPropagation();
  });
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add("visible");
  });
}, { threshold: 0.15 });

document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

function updateCountdown() {
    // South African local time: 13 February 2028, midnight
    const weddingDate = new Date("2028-02-13T00:00:00+02:00");
    const now = new Date();

    let remaining = Math.max(
        0,
        weddingDate.getTime() - now.getTime()
    );

    const days = Math.floor(
        remaining / (1000 * 60 * 60 * 24)
    );

    remaining %= 1000 * 60 * 60 * 24;

    const hours = Math.floor(
        remaining / (1000 * 60 * 60)
    );

    remaining %= 1000 * 60 * 60;

    const minutes = Math.floor(
        remaining / (1000 * 60)
    );

    const seconds = Math.floor(
        (remaining % (1000 * 60)) / 1000
    );

    document.getElementById("days").textContent =
        String(days).padStart(3, "0");

    document.getElementById("hours").textContent =
        String(hours).padStart(2, "0");

    document.getElementById("minutes").textContent =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds").textContent =
        String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);
