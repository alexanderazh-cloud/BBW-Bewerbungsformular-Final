// Webhook-Demo: ausschliesslich fiktive Testdaten übermitteln.
const form = document.querySelector("#applicationForm");
const submitButton = document.querySelector("#submitBtn");
const cvInput = document.querySelector("#cv");
const cvHint = document.querySelector("#cvHint");
const motivation = document.querySelector("#motivation");
const charCount = document.querySelector("#charCount");
const birthdate = document.querySelector("#birthdate");

// Test-Endpoint nur für diese Seiteninstanz, nicht im öffentlichen Repository.
let endpoint = null;
const endpointInput = document.querySelector("#endpointUrl");
const endpointStatus = document.querySelector("#endpointStatus");
const backendLink = document.querySelector("#backendLink");
function disconnectEndpoint() {
  endpoint = null;
  form.action = "#";
  submitButton.disabled = true;
  backendLink.href = "https://webhook.site/";
}
endpointInput.addEventListener("input", () => {
  disconnectEndpoint();
  endpointStatus.textContent = "Bitte die Adresse verbinden.";
});
document.querySelector("#configureEndpoint").addEventListener("click", () => {
  const match = endpointInput.value.trim().match(/^https:\/\/webhook\.site\/([a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12})\/?$/i);
  if (!match) {
    disconnectEndpoint();
    endpointStatus.textContent = "Bitte Your unique URL von webhook.site einfügen.";
    return;
  }
  endpoint = "https://webhook.site/" + match[1];
  form.action = endpoint;
  backendLink.href = "https://webhook.site/#!/view/" + match[1];
  submitButton.disabled = false;
  endpointStatus.textContent = "Testadresse eingestellt. Empfang beim Absenden prüfen.";
});

// Geburtsdatum darf nicht in der Zukunft liegen.
const localToday = new Date();
const yyyy = localToday.getFullYear();
const mm = String(localToday.getMonth() + 1).padStart(2, "0");
const dd = String(localToday.getDate()).padStart(2, "0");
birthdate.max = `${yyyy}-${mm}-${dd}`;

// Zeichen zählen: kleines Komfort-Feature.
motivation.addEventListener("input", () => {
  charCount.textContent = `${motivation.value.length} / 2500`;
});

// Dateityp und Dateigrösse prüfen. accept allein ist keine Garantie.
function checkCV() {
  const file = cvInput.files?.[0];
  cvInput.setCustomValidity("");
  if (!file) {
    cvHint.textContent = "Noch keine Datei gewählt.";
    return;
  }
  const isPdf = file.name.toLowerCase().endsWith(".pdf") &&
    (file.type === "application/pdf" || file.type === "");
  const withinLimit = file.size <= 10 * 1024 * 1024;
  if (!isPdf || !withinLimit) {
    cvInput.setCustomValidity("Bitte eine PDF-Datei mit maximal 10 MB auswählen.");
    cvHint.textContent = "Ungültige Datei: Nur PDF bis 10 MB.";
    return;
  }
  cvHint.textContent = `Ausgewählt: ${file.name}`;
}
cvInput.addEventListener("change", checkCV);

// Erst beim Klick Fehlermeldungen sichtbar machen.
submitButton.addEventListener("click", () => {
  checkCV();
  form.classList.add("was-validated");
});

// Bei gültigen Eingaben übernimmt der Browser den POST-Request.
form.addEventListener("submit", (event) => {
  if (!endpoint) {
    event.preventDefault();
    endpointStatus.textContent = "Zuerst Webhook-Testadresse verbinden.";
    return;
  }
  checkCV();
  form.classList.add("was-validated");
  if (!form.checkValidity()) {
    event.preventDefault();
    form.reportValidity();
  }
});

// Nur fiktive Beispieldaten eintragen. Dateien müssen manuell gewählt werden.
document.querySelector("#fillDemo").addEventListener("click", () => {
  const demo = {
    gender: "keine-angabe",
    birthdate: "",
    firstName: "Max",
    lastName: "Testperson",
    street: "Teststrasse",
    houseNo: "99",
    zip: "8400",
    city: "Winterthur",
    email: "bewerbung@example.com",
    phone: "0000000000",
    motivation: "Diese fiktive Bewerbung dient ausschliesslich zum Testen des Webhook-Endpoints.",
    portfolio: "https://example.com"
  };
  for (const [id, value] of Object.entries(demo)) {
    document.getElementById(id).value = value;
  }
  form.querySelector('input[name="kontaktart"][value="email"]').checked = true;
  document.querySelector("#privacy").checked = false;
  cvInput.value = "";
  checkCV();
  motivation.dispatchEvent(new Event("input"));
  form.classList.remove("was-validated");
});

// Nur im lokalen Live Server die private Testkonfiguration laden.
if (["localhost", "127.0.0.1", "[::1]"].includes(location.hostname)) {
  const config = document.createElement("script");
  config.src = "webhook.local.js";
  config.onload = () => {
    if (typeof window.LOCAL_WEBHOOK_URL === "string" && !endpointInput.value) {
      endpointInput.value = window.LOCAL_WEBHOOK_URL;
      document.querySelector("#configureEndpoint").click();
    }
  };
  config.onerror = () => { /* Manuelle Verbindung bleibt möglich. */ };
  document.head.appendChild(config);
}
