(() => {
  const VALENTINE_DATE = "2027-02-14";
  const lagosDate = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Africa/Lagos",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).format(new Date());

  const unlocked = lagosDate === VALENTINE_DATE;
  const heart = document.querySelector(".heart-scene");
  const answers = document.querySelector(".answers");

  // The question and heart are the entire experience until Valentine's Day.
  if (answers && unlocked) answers.hidden = false;

  if (heart) {
    heart.addEventListener("click", () => {
      heart.classList.remove("is-loved");
      // Restart the animation on every tap.
      void heart.offsetWidth;
      heart.classList.add("is-loved");

      for (let i = 0; i < 7; i += 1) {
        const petal = document.createElement("span");
        petal.className = "floating-heart";
        petal.textContent = i % 2 ? "♡" : "♥";
        petal.style.setProperty("--angle", `${(360 / 7) * i}deg`);
        heart.appendChild(petal);
        window.setTimeout(() => petal.remove(), 1150);
      }
    });
  }

  document.querySelector(".yes-button")?.addEventListener("click", () => {
    if (unlocked) window.location.href = "yes.html";
  });

  document.querySelector(".no-button")?.addEventListener("click", () => {
    if (unlocked) window.location.href = "no.html";
  });
})();
