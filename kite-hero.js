(() => {
  const line = document.getElementById("kiteHeroLine");
  if (!line) return;

  const phrases = [
    "A feminist journal building cultural intelligence.",
    "Stories from the margins, told loud.",
    "गुलाबी है, बगावत है."
  ];

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (reduceMotion.matches) return;

  let phraseIndex = 0;
  let wordTimers = [];

  function clearWordTimers() {
    wordTimers.forEach(window.clearTimeout);
    wordTimers = [];
  }

  function showPhrase(index) {
    clearWordTimers();
    line.classList.remove("is-sweeping");
    line.replaceChildren();

    const words = phrases[index].split(/\s+/);
    words.forEach((word, wordIndex) => {
      const span = document.createElement("span");
      span.className = "kite-hero-line-word";
      span.textContent = word;
      line.appendChild(span);
      if (wordIndex < words.length - 1) line.appendChild(document.createTextNode(" "));
      wordTimers.push(window.setTimeout(() => span.classList.add("is-visible"), 90 * wordIndex + 60));
    });

    const sweepDelay = words.length * 90 + 180;
    wordTimers.push(window.setTimeout(() => line.classList.add("is-sweeping"), sweepDelay));
  }

  showPhrase(phraseIndex);
  window.setInterval(() => {
    phraseIndex = (phraseIndex + 1) % phrases.length;
    showPhrase(phraseIndex);
  }, 5200);

  reduceMotion.addEventListener?.("change", event => {
    if (event.matches) {
      clearWordTimers();
      line.classList.remove("is-sweeping");
      line.textContent = phrases[0];
    }
  });
})();
