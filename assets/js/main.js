const faqButtons = document.querySelectorAll(".faq-q");

faqButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const item = button.closest(".faq-item");
    const isOpen = item.classList.toggle("open");
    button.setAttribute("aria-expanded", String(isOpen));
  });
});

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!reducedMotion && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
} else {
  document.querySelectorAll(".reveal").forEach((element) => element.classList.add("visible"));
}

const copyButton = document.querySelector("#copyPitch");

copyButton?.addEventListener("click", async () => {
  const pitch = document.querySelector("#pitchText")?.innerText.trim() ?? "";
  const original = copyButton.innerHTML;

  try {
    await navigator.clipboard.writeText(pitch);
    copyButton.textContent = "Copie";
  } catch {
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(document.querySelector("#pitchText"));
    selection.removeAllRanges();
    selection.addRange(range);
    copyButton.textContent = "Texte selectionne";
  }

  window.setTimeout(() => {
    copyButton.innerHTML = original;
  }, 2200);
});

const contactForm = document.querySelector("#contactForm");
const formStatus = document.querySelector("#formStatus");

contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!contactForm.checkValidity()) {
    contactForm.reportValidity();
    formStatus.textContent = "Completez les champs obligatoires avant l'envoi.";
    return;
  }

  const data = new FormData(contactForm);
  const subject = encodeURIComponent("Demande de demo QR Restaurant");
  const body = encodeURIComponent([
    `Nom: ${data.get("name")}`,
    `Restaurant: ${data.get("restaurant")}`,
    `Telephone: ${data.get("phone")}`,
    `Email: ${data.get("email") || "Non precise"}`,
    "",
    `Besoin: ${data.get("message") || "Non precise"}`
  ].join("\n"));

  window.location.href = `mailto:contact@qr-restaurant.local?subject=${subject}&body=${body}`;
  formStatus.textContent = "Votre application mail va s'ouvrir avec la demande pre-remplie.";
});
