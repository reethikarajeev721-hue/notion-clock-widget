const hourHand = document.querySelector(".hour-hand");
const minuteHand = document.querySelector(".minute-hand");
const secondHand = document.querySelector(".second-hand");

const monthDisplay = document.querySelector("#month");
const dateDisplay = document.querySelector("#date");
function updateClock() {

    const now = new Date();

    const hours = now.getHours() % 12;
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();
    const milliseconds = now.getMilliseconds();

    // Smooth angles
    const secondAngle = (seconds + milliseconds / 1000) * 6;

    const minuteAngle = (minutes + seconds / 60) * 6;

    const hourAngle = (hours + minutes / 60) * 30;

    // Rotate hands
    secondHand.style.transform =
        `translate(-50%, -100%) rotate(${secondAngle}deg)`;

    minuteHand.style.transform =
        `translate(-50%, -100%) rotate(${minuteAngle}deg)`;

    hourHand.style.transform =
        `translate(-50%, -100%) rotate(${hourAngle}deg)`;
}

// Run immediately
updateClock();

// Update ~60 FPS for smooth movement
setInterval(updateClock, 16);

 