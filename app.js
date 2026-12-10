const form = document.getElementById("applicationForm");
const webhookInput = document.getElementById("webhookUrl");
const saveWebhookBtn = document.getElementById("saveWebhookBtn");
const clearWebhookBtn = document.getElementById("clearWebhookBtn");
const openWebhookBtn = document.getElementById("openWebhookBtn");
const fillDemoBtn = document.getElementById("fillDemoBtn");
const statusLabel = document.getElementById("statusLabel");
const motivation = document.getElementById("motivation");
const motivationCounter = document.getElementById("motivationCounter");
const cvInput = document.getElementById("cv");
const fileNameBadge = document.getElementById("fileNameBadge");
const birthDate = document.getElementById("birthDate");
const scrollProgress = document.getElementById("scrollProgress");
const tiltShell = document.getElementById("tiltShell");
const formCard = document.querySelector(".form-card");
const submitBtn = document.getElementById("submitBtn");

const STORAGE_KEY = "bbwWebhookUrl";

function dashboardUrlFromWebhook(url) {
  const match = url.match(/webhook\.site\/([a-z0-9-]+)/i);
  return match ? `https://webhook.site/#!/view/${match[1]}` : "https://webhook.site/";
}

function setStatus(text) {
  statusLabel.textContent = text;
}

function saveWebhook() {
  const value = webhookInput.value.trim();
  if (!value) {
    localStorage.removeItem(STORAGE_KEY);
    form.removeAttribute("action");
    openWebhookBtn.href = "https://webhook.site/";
    setStatus("Webhook fehlt");
    webhookInput.classList.add("is-invalid");
    return;
  }

  const valid = /^https:\/\/webhook\.site\/[a-z0-9-]+$/i.test(value);
  if (!valid) {
    webhookInput.classList.add("is-invalid");
    setStatus("Webhook ungültig");
    return;
  }

  webhookInput.classList.remove("is-invalid");
  localStorage.setItem(STORAGE_KEY, value);
  form.action = value;
  openWebhookBtn.href = dashboardUrlFromWebhook(value);
  setStatus("Webhook verbunden");
}

function loadWebhook() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    webhookInput.value = saved;
    form.action = saved;
    openWebhookBtn.href = dashboardUrlFromWebhook(saved);
    setStatus("Webhook geladen");
  } else {
    setStatus("Bereit");
  }
}

function clearWebhook() {
  webhookInput.value = "";
  localStorage.removeItem(STORAGE_KEY);
  form.removeAttribute("action");
  openWebhookBtn.href = "https://webhook.site/";
  setStatus("Webhook gelöscht");
}

function setMaxBirthDate() {
  const today = new Date().toISOString().split("T")[0];
  birthDate.max = today;
}

function updateMotivationCounter() {
  const length = motivation.value.length;
  motivationCounter.textContent = `${length} / 1200`;
}

function validatePdf() {
  const file = cvInput.files[0];
  if (!file) {
    fileNameBadge.textContent = "Keine Datei gewählt";
    cvInput.setCustomValidity("");
    return;
  }

  const isPdf = file.name.toLowerCase().endsWith(".pdf") || file.type === "application/pdf";
  const withinLimit = file.size <= 10 * 1024 * 1024;

  fileNameBadge.textContent = `${file.name} · ${(file.size / 1024 / 1024).toFixed(2)} MB`;

  if (!isPdf) {
    cvInput.setCustomValidity("Bitte nur PDF-Dateien hochladen.");
    fileNameBadge.textContent = "Ungültig – nur PDF erlaubt";
  } else if (!withinLimit) {
    cvInput.setCustomValidity("Die Datei darf maximal 10 MB gross sein.");
    fileNameBadge.textContent = "Ungültig – Datei zu gross";
  } else {
    cvInput.setCustomValidity("");
  }
}

function fillDemoData() {
  document.getElementById("gender").value = "Mann";
  document.getElementById("firstName").value = "Alexander";
  document.getElementById("lastName").value = "Muster";
  document.getElementById("street").value = "Bahnhofstrasse";
  document.getElementById("houseNumber").value = "12A";
  document.getElementById("zip").value = "8400";
  document.getElementById("city").value = "Winterthur";
  document.getElementById("email").value = "alexander.muster@example.com";
  document.getElementById("phone").value = "+41 79 123 45 67";
  document.getElementById("birthDate").value = "2007-03-18";
  document.getElementById("contactEither").checked = true;
  document.getElementById("portfolio").value = "https://example.com/portfolio";
  document.getElementById("privacyAccepted").checked = true;

  motivation.value =
    "Ich interessiere mich sehr für dieses Praktikum, weil ich mein Wissen in Webentwicklung, Gestaltung und digitalen Prozessen vertiefen möchte. Besonders spannend finde ich die Verbindung von Technik, Benutzererlebnis und sauberer Umsetzung im Frontend. Ich arbeite motiviert, lerne schnell und möchte praktische Erfahrung sammeln.";

  updateMotivationCounter();
  setStatus("Testdaten eingefügt");
}

function handleSubmit(event) {
  form.classList.add("was-validated");
  validatePdf();

  const contactChecked = document.querySelector('input[name="kontaktart"]:checked');
  if (!contactChecked) {
    document.querySelector(".contact-feedback")?.classList.add("d-block");
  }

  if (!form.checkValidity()) {
    event.preventDefault();
    event.stopPropagation();
    setStatus("Formular unvollständig");
    return;
  }

  if (!form.action) {
    event.preventDefault();
    webhookInput.classList.add("is-invalid");
    setStatus("Zuerst Webhook verbinden");
    webhookInput.focus();
    return;
  }

  setStatus("Wird gesendet...");
  submitBtn.disabled = true;
  setTimeout(() => {
    submitBtn.disabled = false;
    setStatus("Gesendet");
  }, 1500);
}

function setupReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("in-view");
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
}

function setupTilt() {
  if (!tiltShell || !formCard) return;

  tiltShell.addEventListener("pointermove", (event) => {
    const rect = tiltShell.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    const rotateY = (x - 0.5) * 8;
    const rotateX = (0.5 - y) * 7;
    formCard.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-2px)`;
  });

  tiltShell.addEventListener("pointerleave", () => {
    formCard.style.transform = "rotateX(0deg) rotateY(0deg)";
  });
}

function updateScrollProgress() {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const progress = maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0;
  scrollProgress.style.width = `${progress}%`;
}

function setupCanvasBackground() {
  const canvas = document.getElementById("bgCanvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  let width = 0;
  let height = 0;
  let scrollFactor = 0;
  let mouseX = 0;
  let mouseY = 0;

  const points = Array.from({ length: 90 }, () => {
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(Math.random() * 2 - 1);
    const radius = 120 + Math.random() * 120;
    return {
      x: radius * Math.sin(phi) * Math.cos(theta),
      y: radius * Math.cos(phi),
      z: radius * Math.sin(phi) * Math.sin(theta)
    };
  });

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function project(point, time) {
    const angleY = time * 0.00018 + scrollFactor * 0.3;
    const angleX = time * 0.00012 + mouseY * 0.0000009;
    const angleZ = time * 0.00008 + mouseX * 0.0000007;

    let x = point.x;
    let y = point.y;
    let z = point.z;

    let x1 = x * Math.cos(angleY) - z * Math.sin(angleY);
    let z1 = x * Math.sin(angleY) + z * Math.cos(angleY);

    let y2 = y * Math.cos(angleX) - z1 * Math.sin(angleX);
    let z2 = y * Math.sin(angleX) + z1 * Math.cos(angleX);

    let x3 = x1 * Math.cos(angleZ) - y2 * Math.sin(angleZ);
    let y3 = x1 * Math.sin(angleZ) + y2 * Math.cos(angleZ);

    const depth = 420 / (420 + z2 + 220);
    return {
      x: x3 * depth + width / 2,
      y: y3 * depth + height / 2,
      z: z2,
      depth
    };
  }

  function draw(time) {
    ctx.clearRect(0, 0, width, height);

    const projected = points.map((p) => project(p, time));

    for (let i = 0; i < projected.length; i++) {
      for (let j = i + 1; j < projected.length; j++) {
        const dx = projected[i].x - projected[j].x;
        const dy = projected[i].y - projected[j].y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 120) {
          const alpha = 1 - distance / 120;
          ctx.strokeStyle = `rgba(130, 190, 255, ${alpha * 0.16})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(projected[i].x, projected[i].y);
          ctx.lineTo(projected[j].x, projected[j].y);
          ctx.stroke();
        }
      }
    }

    projected.forEach((p) => {
      const r = Math.max(1.2, 3.4 * p.depth);
      const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r * 3);
      gradient.addColorStop(0, "rgba(186, 223, 255, 0.95)");
      gradient.addColorStop(1, "rgba(103, 169, 255, 0)");
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(p.x, p.y, r * 3, 0, Math.PI * 2);
      ctx.fill();
    });

    requestAnimationFrame(draw);
  }

  resize();
  requestAnimationFrame(draw);

  window.addEventListener("resize", resize);
  window.addEventListener("scroll", () => {
    scrollFactor = window.scrollY * 0.002;
  });
  window.addEventListener("pointermove", (event) => {
    mouseX = event.clientX - width / 2;
    mouseY = event.clientY - height / 2;
  });
}

saveWebhookBtn.addEventListener("click", saveWebhook);
clearWebhookBtn.addEventListener("click", clearWebhook);
fillDemoBtn.addEventListener("click", fillDemoData);
motivation.addEventListener("input", updateMotivationCounter);
cvInput.addEventListener("change", validatePdf);
form.addEventListener("submit", handleSubmit);
window.addEventListener("scroll", updateScrollProgress);

loadWebhook();
setMaxBirthDate();
updateMotivationCounter();
setupReveal();
setupTilt();
setupCanvasBackground();
updateScrollProgress();
