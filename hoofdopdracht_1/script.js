function lightMode() {
  document.body.classList.remove("dark-mode");
  document.body.classList.add("light-mode");

  document.getElementById("title").textContent = "Good morning";

  const icon = document.getElementById("icon");
  icon.textContent = "☀️";
  icon.setAttribute("aria-label", "Sun");
}

function darkMode() {
  document.body.classList.remove("light-mode");
  document.body.classList.add("dark-mode");

  document.getElementById("title").textContent = "Good night";

  const icon = document.getElementById("icon");
  icon.textContent = "🌙";
  icon.setAttribute("aria-label", "Moon");
}

lightMode();