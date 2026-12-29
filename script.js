// Amir's personal website — small interactions and theme controls.
document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;
  const themeButtons = document.querySelectorAll(".theme-toggle");
  const savedTheme = localStorage.getItem("amir-theme");
  if (savedTheme === "light") body.classList.add("light");

  function updateThemeButtons() {
    const light = body.classList.contains("light");
    themeButtons.forEach(button => {
      const icon = button.querySelector(".theme-icon");
      const label = button.querySelector(".theme-label");
      if (icon) icon.textContent = light ? "☾" : "☼";
      if (label) label.textContent = light ? "DARK" : "LIGHT";
      button.setAttribute("aria-label", light ? "Switch to dark theme" : "Switch to light theme");
    });
  }
  updateThemeButtons();
  themeButtons.forEach(button => button.addEventListener("click", () => {
    body.classList.toggle("light");
    localStorage.setItem("amir-theme", body.classList.contains("light") ? "light" : "dark");
    updateThemeButtons();
  }));

  document.querySelectorAll("[data-year]").forEach(el => el.textContent = new Date().getFullYear());

  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");
  if (menuButton && nav) menuButton.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.textContent = open ? "×" : "☰";
  });

  const progress = document.querySelector(".scroll-progress");
  if (progress) {
    const updateProgress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = (max > 0 ? window.scrollY / max * 100 : 0) + "%";
    };
    window.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();
  }

  // Contact form: prepares a Telegram message. The visitor must press Send in Telegram.
  const feedbackForm = document.getElementById("feedbackForm");
  if (feedbackForm) feedbackForm.addEventListener("submit", event => {
    event.preventDefault();
    const name = document.getElementById("visitorName").value.trim() || "Not provided";
    const type = document.getElementById("feedbackType").value;
    const message = document.getElementById("feedbackMessage").value.trim();
    if (message.length < 3) return;
    const text = `Hello Amir!%0A%0AName: ${encodeURIComponent(name)}%0AType: ${encodeURIComponent(type)}%0A%0AMessage:%0A${encodeURIComponent(message)}`;
    document.getElementById("formHint").textContent = "Telegram is opening. Please review the message and press Send there.";
    window.open(`https://t.me/boy_amir2204?text=${text}`, "_blank", "noopener");
  });

  // Lab: accent color preview.
  const preview = document.getElementById("colorPreview");
  const colorName = document.getElementById("colorName");
  document.querySelectorAll(".swatch").forEach(swatch => swatch.addEventListener("click", () => {
    if (preview) preview.style.background = swatch.dataset.color;
    if (colorName) colorName.textContent = "Selected: " + swatch.getAttribute("aria-label").toLowerCase();
  }));

  const thoughts = [
    "Your next idea could become your next project.",
    "A bug is a clue. Follow it, understand it, fix it.",
    "You don't need to know everything to start building.",
    "Small progress is still progress. Keep going.",
    "Read the error message. It is trying to help.",
    "Make it work, understand it, then make it better."
  ];
  const thoughtBox = document.getElementById("thoughtBox");
  const newThought = document.getElementById("newThought");
  if (thoughtBox && newThought) newThought.addEventListener("click", () => {
    let next;
    do { next = thoughts[Math.floor(Math.random() * thoughts.length)]; }
    while (thoughts.length > 1 && next === thoughtBox.textContent);
    thoughtBox.textContent = next;
  });

  // A small temporary checklist. It is intentionally not connected to a server.
  const taskForm = document.getElementById("taskForm");
  const taskInput = document.getElementById("taskInput");
  const taskList = document.getElementById("taskList");
  if (taskForm && taskInput && taskList) {
    taskForm.addEventListener("submit", event => {
      event.preventDefault();
      const value = taskInput.value.trim();
      if (!value) return;
      const li = document.createElement("li");
      const label = document.createElement("label");
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.addEventListener("change", () => li.classList.toggle("done", checkbox.checked));
      label.append(checkbox, document.createTextNode(" " + value));
      const remove = document.createElement("button");
      remove.type = "button";
      remove.setAttribute("aria-label", "Remove task");
      remove.textContent = "×";
      remove.addEventListener("click", () => li.remove());
      li.append(label, remove);
      taskList.append(li);
      taskInput.value = "";
      taskInput.focus();
    });
    taskList.querySelectorAll("li").forEach(li => {
      const checkbox = li.querySelector('input[type="checkbox"]');
      const remove = li.querySelector("button");
      if (checkbox) checkbox.addEventListener("change", () => li.classList.toggle("done", checkbox.checked));
      if (remove) remove.addEventListener("click", () => li.remove());
    });
  }
});