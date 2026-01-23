// Fun messages to display
const messages = [
    "You're doing great! Keep clicking!",
    "JavaScript is awesome!",
    "Hello from the other side!",
    "Coding is like magic!",
    "Have a wonderful day!",
    "You're a natural at this!",
    "Welcome to web development!",
    "The journey of 1000 lines begins with Hello World!",
    "Keep calm and code on!",
    "Bugs are just features in disguise!"
];

// Background gradient combinations (dark mode)
const gradients = [
    "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)",
    "linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)",
    "linear-gradient(135deg, #232526 0%, #414345 100%)",
    "linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)",
    "linear-gradient(135deg, #2c3e50 0%, #4ca1af 100%)",
    "linear-gradient(135deg, #141e30 0%, #243b55 100%)",
    "linear-gradient(135deg, #0f2027 0%, #203a43 50%, #2c5364 100%)",
    "linear-gradient(135deg, #2d1f3d 0%, #1a1a2e 100%)"
];

// Fun emojis to display
const emojis = ["🎉", "✨", "🌟", "💫", "🎊", "🚀", "💻", "🔥", "👏", "🎈"];

// Counter variable
let clickCount = 0;

// Get DOM elements
const greeting = document.getElementById("greeting");
const message = document.getElementById("message");
const counter = document.getElementById("counter");
const colorBtn = document.getElementById("colorBtn");
const messageBtn = document.getElementById("messageBtn");
const counterBtn = document.getElementById("counterBtn");
const emojiContainer = document.getElementById("emoji-container");

// Set greeting based on time of day
function setTimeGreeting() {
    const hour = new Date().getHours();
    let timeGreeting;

    if (hour < 12) {
        timeGreeting = "Good Morning, World!";
    } else if (hour < 17) {
        timeGreeting = "Good Afternoon, World!";
    } else {
        timeGreeting = "Good Evening, World!";
    }

    greeting.textContent = timeGreeting;
}

// Change background color
function changeColors() {
    const randomGradient = gradients[Math.floor(Math.random() * gradients.length)];
    document.body.style.background = randomGradient;

    // Also change the heading color (dark mode friendly)
    const colors = ["#e0e0e0", "#a78bfa", "#f472b6", "#34d399", "#fb923c", "#60a5fa"];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    greeting.style.color = randomColor;
}

// Show random message
function showRandomMessage() {
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    message.textContent = randomMessage;

    // Add a little bounce animation
    message.style.transform = "scale(1.1)";
    setTimeout(() => {
        message.style.transform = "scale(1)";
    }, 200);
}

// Increment counter and show emoji
function incrementCounter() {
    clickCount++;
    counter.textContent = clickCount;

    // Spawn a floating emoji
    spawnEmoji();

    // Special messages at milestones
    if (clickCount === 10) {
        message.textContent = "10 clicks! You're on fire! 🔥";
    } else if (clickCount === 25) {
        message.textContent = "25 clicks! Unstoppable! 💪";
    } else if (clickCount === 50) {
        message.textContent = "50 clicks! You're a legend! 🏆";
    } else if (clickCount === 100) {
        message.textContent = "100 CLICKS! ABSOLUTE CHAMPION! 👑";
        // Celebration - spawn multiple emojis
        for (let i = 0; i < 10; i++) {
            setTimeout(() => spawnEmoji(), i * 100);
        }
    }
}

// Spawn floating emoji
function spawnEmoji() {
    const emoji = document.createElement("span");
    emoji.className = "floating-emoji";
    emoji.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    emojiContainer.appendChild(emoji);

    // Remove emoji after animation
    setTimeout(() => {
        emoji.remove();
    }, 1000);
}

// Event listeners
colorBtn.addEventListener("click", changeColors);
messageBtn.addEventListener("click", showRandomMessage);
counterBtn.addEventListener("click", incrementCounter);

// Initialize with time-based greeting
setTimeGreeting();

// Log a welcome message to the console
console.log("👋 Welcome to Hello World!");
console.log("🔍 Open this console to see what's happening behind the scenes!");
