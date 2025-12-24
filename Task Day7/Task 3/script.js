const marbles = document.querySelectorAll(".marble-row img");
let current = 0;
const normal = "marbels/marble1.jpg";
const active = "marbels/marble2.jpg";

setInterval(() => {
    marbles[current].src = normal;
    current = (current + 1) % marbles.length;
    marbles[current].src = active;
}, 500);


