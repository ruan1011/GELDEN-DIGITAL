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
