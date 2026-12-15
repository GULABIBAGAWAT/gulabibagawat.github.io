(() => {
  const line = document.getElementById("kiteHeroLine");
  if (!line) return;
  // The underline lives on the outer line (p.kite-hero-line), so the sweep class goes there.
  const holder = line.closest(".kite-hero-line") || line;

  const phrases = [
    "A feminist journal building cultural intelligence.",
    "Stories from the margins, told loud.",
    "गुलाबी है, बगावत है."
  ];

  // On phones, size the line so the longest phrase stays on one line.
  const phone = window.matchMedia("(max-width: 620px)");
  function fitLine() {
    holder.style.fontSize = "";
    if (!phone.matches) return;
    const box = holder.parentElement;
    if (!box) return;
    const probe = document.createElement("span");
    probe.style.cssText = "position:absolute;visibility:hidden;white-space:nowrap;left:0;top:0";
    probe.textContent = phrases[0];
    holder.appendChild(probe);
    const room = box.clientWidth - 4;
    const width = probe.getBoundingClientRect().width * 1.08; // word gaps are a little wider than spaces
    probe.remove();
    if (width > room) {
      const size = parseFloat(getComputedStyle(holder).fontSize) * room / width;
      holder.style.fontSize = Math.max(13, Math.floor(size * 10) / 10) + "px";
    }
  }
  fitLine();
  window.addEventListener("resize", fitLine);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitLine);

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
    holder.classList.remove("is-sweeping");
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
    wordTimers.push(window.setTimeout(() => holder.classList.add("is-sweeping"), sweepDelay));
  }

  showPhrase(phraseIndex);
  window.setInterval(() => {
    phraseIndex = (phraseIndex + 1) % phrases.length;
    showPhrase(phraseIndex);
  }, 5200);

  reduceMotion.addEventListener?.("change", event => {
    if (event.matches) {
      clearWordTimers();
      holder.classList.remove("is-sweeping");
      line.textContent = phrases[0];
    }
  });
})();
