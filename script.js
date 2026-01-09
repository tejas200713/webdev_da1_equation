/* ---------- USER DATABASE ---------- */
const users = {
    "tejasai.pcs@gmail.com": { password: "12345", email: "tejasai.pcs@gmail.com" },
    "user@test.com": { password: "test123", email: "user@test.com" }
};

/* ---------- CAPTCHA DATABASE ---------- */
const captchaValues = {
    1: "AB3D", 2: "9XK2", 3: "LM45", 4: "PQR8", 5: "7HGF",
    6: "Z9Y3", 7: "K8M2", 8: "WX45", 9: "J7L9", 10: "T3Q8"
};

let attempts = 0;
let currentCaptcha = null;

/* ---------- LOAD CAPTCHA ---------- */
function loadCaptcha() {
    const num = Math.floor(Math.random() * 10) + 1;
    currentCaptcha = num;
    document.getElementById("captchaImage").src = `captcha/${num}.jpg`;
}
loadCaptcha();

/* ---------- LOGIN ---------- */
function login() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const captchaInput = document.getElementById("captchaInput").value;
    const msg = document.getElementById("message");

    msg.className = "error";

    if (!users[username]) {
        msg.textContent = "Invalid email ID";
        return;
    }

    if (users[username].password !== password ||
        captchaValues[currentCaptcha] !== captchaInput) {
        failed(username);
        return;
    }

    msg.className = "success";
    msg.textContent = "Login Successful";
    showAnimalDialog();
}

/* ---------- FAILED ATTEMPTS ---------- */
function failed(email) {
    attempts++;
    loadCaptcha();

    const msg = document.getElementById("message");
    const mailBtn = document.getElementById("mailBtn");

    if (attempts >= 3) {
        blockedEmail = email;

        msg.textContent =
            "Multiple failed attempts detected. Click below to send security alert.";

        mailBtn.style.display = "block";
        return;
    }

    msg.textContent =
        `Invalid credentials or CAPTCHA. Attempts left: ${3 - attempts}`;
}

/* ---------- ANIMAL SOUND VERIFICATION ---------- */
const animalSounds = {
    dog: "sounds/dog.mp3",
    cat: "sounds/cat.mp3",
    cow: "sounds/cow.mp3",
    lion: "sounds/lion.mp3",
    bird: "sounds/bird.mp3"
};

let currentAnimal = "";

function showAnimalDialog() {
    document.querySelector(".login-box").style.display = "none";
    document.getElementById("animalDialog").classList.remove("hidden");
    generateAnimal();
}

function generateAnimal() {
    const animals = Object.keys(animalSounds);
    currentAnimal = animals[Math.floor(Math.random() * animals.length)];
    document.getElementById("animalAudio").src = animalSounds[currentAnimal];
}

function playSound() {
    document.getElementById("animalAudio").play();
}

function checkAnimal() {
    const userInput = document.getElementById("animalInput").value
        .trim().toLowerCase();
    const msg = document.getElementById("animalMsg");
    if (userInput === currentAnimal) {
        msg.textContent = "Verification Successful ✅";
        msg.style.color = "lightgreen";
        audio.pause();
    } else {
        msg.textContent = "Wrong answer ❌ Try again";
        msg.style.color = "red";
    }

}
function sendSecurityMail() {
    const subject = encodeURIComponent("Security Alert");
    const body = encodeURIComponent(
        "Alert: Multiple failed login attempts detected on your account."
    );

    window.location.href =
        `mailto:${blockedEmail}?subject=${subject}&body=${body}`;
}
