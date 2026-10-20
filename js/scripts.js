
const phrases = [
  "quality.",
  "automation.",
  "data.",
  "artificial intelligence."
];

const typingText = document.getElementById("typing-text");

let phraseIndex = 0;
let characterIndex = phrases[0].length;
let deleting = true;

const reduceMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

function typeEffect() {
  const phrase = phrases[phraseIndex];

  if (deleting) {
    characterIndex--;
    typingText.textContent = phrase.substring(
      0,
      Math.max(0, characterIndex)
    );

    if (characterIndex <= 0) {
      deleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
    }

    setTimeout(typeEffect, 45);
  } else {
    const nextPhrase = phrases[phraseIndex];

    characterIndex++;
    typingText.textContent = nextPhrase.substring(
      0,
      characterIndex
    );

    if (characterIndex >= nextPhrase.length) {
      deleting = true;
      setTimeout(typeEffect, 1500);
    } else {
      setTimeout(typeEffect, 75);
    }
  }
}

if (!reduceMotion) {
  setTimeout(typeEffect, 1500);
}
