const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

let noTexts = [
  "Are you sure? 😕",
  "Think again 🥺",
  "You might regret this...",
  "Last chance 😭",
  "I am getting sad now 💔",
  "This is emotional damage",
  "I told my friends about you...",
  "This website took effort 😔",
  "Okay now I’m crying fr",
  "Heart successfully broken 💔",
  "Imagine how cute we’d be though",
  "I will pretend this never happened",
  "Wow. Just wow.",
  "So it’s like that huh",
  "This button is tired",
  "The Yes button is judging you",
  "This is why villains exist",
];

let noCount = 0;
let yesScale = 1;

noBtn.addEventListener("click", () => {
  if (noCount < noTexts.length) {
    noBtn.innerText = noTexts[noCount];
    noCount++;
  } else {
    noBtn.innerText = "Just click Yes already 😭";
  }

  // Gentle growth every time
  yesScale += 0.08;
  yesBtn.style.transform = `scale(${yesScale})`;
});

yesBtn.addEventListener("click", () => {
  document.body.innerHTML = `
    <div style="text-align:center; animation: popIn 0.8s ease;">
      <h1 style="font-size:3em; color:#ff4d8d;">CONGRATULATIONS 🎉💘</h1>
      <h2>You just made me the happiest person alive 😌</h2>
      <p style="font-size:1.2em;">Happy Valentine’s Day 💖</p>
    </div>
  `;
});

// Floating hearts
setInterval(() => {
  let heart = document.createElement("div");
  heart.className = "heart";
  heart.innerText = "💖";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = Math.random() * 20 + 15 + "px";
  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 6000);
}, 400);
