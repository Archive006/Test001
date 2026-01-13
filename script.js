const btn = document.getElementById("toggleBtn");
const statusText = document.getElementById("statusText");

let active = false;

btn.addEventListener("click", () => {
  active = !active;

  statusText.textContent = active ? "OVERDRIVE" : "STABLE";
  statusText.style.color = active ? "#ff3bff" : "#00ffcc";
  btn.textContent = active ? "SHUT DOWN CORE" : "ACTIVATE CORE";

  document.body.style.background = active
    ? "radial-gradient(circle at top, #24004d, #020412)"
    : "radial-gradient(circle at top, #0a0f2c, #020412)";
});
