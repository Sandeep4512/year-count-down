const blocksContainer = document.getElementById("blocks");
const totalBlocks = 12;

// Create month blocks
for (let i = 0; i < totalBlocks; i++) {
  const div = document.createElement("div");
  div.classList.add("block");
  blocksContainer.appendChild(div);
}

function updateCountdown() {
  const now = new Date();
  const currentYear = now.getFullYear();
  const yearEnd = new Date(currentYear + 1, 0, 1); // Jan 1 next year
  const yearStart = new Date(currentYear, 0, 1);

  let tempDate = new Date(now);

  // YEARS
  let years = yearEnd.getFullYear() - tempDate.getFullYear();
  tempDate.setFullYear(tempDate.getFullYear() + years);
  if (tempDate > yearEnd) {
    years--;
    tempDate.setFullYear(tempDate.getFullYear() - 1);
  }

  // MONTHS
  let months = yearEnd.getMonth() - tempDate.getMonth();
  if (months < 0) months += 12;
  tempDate.setMonth(tempDate.getMonth() + months);
  if (tempDate > yearEnd) {
    months--;
    tempDate.setMonth(tempDate.getMonth() - 1);
  }

  // Remaining ms
  let diff = yearEnd - tempDate;

  const weekMs = 1000 * 60 * 60 * 24 * 7;
  const dayMs = 1000 * 60 * 60 * 24;
  const hourMs = 1000 * 60 * 60;
  const minMs = 1000 * 60;
  const secMs = 1000;

  const weeks = Math.floor(diff / weekMs);
  diff %= weekMs;

  const days = Math.floor(diff / dayMs);
  diff %= dayMs;

  const hours = Math.floor(diff / hourMs);
  diff %= hourMs;

  const minutes = Math.floor(diff / minMs);
  diff %= minMs;

  const seconds = Math.floor(diff / secMs);
  const milliseconds = diff % 1000;

  // UI update
  document.getElementById("years").innerText = years;
  document.getElementById("months").innerText = months;
  document.getElementById("weeks").innerText = weeks;
  document.getElementById("days").innerText = days;
  document.getElementById("hours").innerText = hours;
  document.getElementById("minutes").innerText = minutes;
  document.getElementById("seconds").innerText = seconds;
  document.getElementById("ms").innerText = milliseconds;

  // Progress bar
  const totalYearTime = yearEnd - yearStart;
  const timePassed = now - yearStart;
  const progressPercent = ((timePassed / totalYearTime) * 100).toFixed(2);

  document.getElementById("progressBar").style.width = progressPercent + "%";
  document.getElementById("progressText").innerText =
    `Year Progress: ${progressPercent}% completed`;

  // Month blocks update
  const currentMonth = now.getMonth();
  const blocks = document.querySelectorAll(".block");

  blocks.forEach((block, index) => {
    block.classList.toggle("past", index <= currentMonth);
  });
}

// ✅ Only ONE interval
setInterval(updateCountdown, 50);
updateCountdown();


let startX = 0;

document.addEventListener("touchstart", (e) => {
  startX = e.touches[0].clientX;
});

document.addEventListener("touchend", (e) => {
  const endX = e.changedTouches[0].clientX;
  const diff = endX - startX;

  if (Math.abs(diff) > 60) {
    document.body.classList.toggle("light");
  }
});




if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("service-worker.js").then((reg) => {
    reg.onupdatefound = () => {
      const newWorker = reg.installing;
      newWorker.onstatechange = () => {
        if (
          newWorker.state === "installed" &&
          navigator.serviceWorker.controller
        ) {
          console.log("New version available. Refresh page!");
        }
      };
    };
  });
}
