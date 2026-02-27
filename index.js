// Target Date: March 6, 2026
const destination = new Date("Mar 6, 2026 00:00:00").getTime();

const updateTimer = () => {
    const now = new Date().getTime();
    const diff = destination - now;

    // Time calculations
    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const s = Math.floor((diff % (1000 * 60)) / 1000);

    // Update the DOM
    if (diff > 0) {
        document.getElementById("days").innerText = d.toString().padStart(2, '0');
        document.getElementById("hours").innerText = h.toString().padStart(2, '0');
        document.getElementById("mins").innerText = m.toString().padStart(2, '0');
        document.getElementById("secs").innerText = s.toString().padStart(2, '0');
    } else {
        // What happens when the time reaches zero
        document.getElementById("timer").innerHTML = "<h3>It's Celebration Time! FAM </h3>";
    }
};

// Update every second
setInterval(updateTimer, 1000);

// Run once immediately so there is no 1-second delay
updateTimer();

