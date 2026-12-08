(() => {
  const toggle = document.getElementById("waterToggle");
  const stateText = document.getElementById("stateText");
  let movingTimer;

  function setState(on) {
    toggle.setAttribute("aria-checked", String(on));
    stateText.textContent = on ? "ON" : "OFF";
    toggle.classList.add("is-moving");
    clearTimeout(movingTimer);
    movingTimer = setTimeout(() => toggle.classList.remove("is-moving"), 720);
  }

  toggle.addEventListener("click", () => {
    setState(toggle.getAttribute("aria-checked") !== "true");
  });

  // Native button keyboard support (Space/Enter) is retained automatically.
})();