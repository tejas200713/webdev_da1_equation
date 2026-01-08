/* ---------- USER DATABASE ---------- */
const users = {
    "tejasai@gmail.com": {
        password: "12345",
        email: "tejasai@gmail.com"
    },
    "user@test.com": {
        password: "test123",
        email: "user@test.com"
    }
};

/* ---------- CAPTCHA DATABASE ---------- */
const captchaValues = {
    1: "AB3D",
    2: "9XK2",
    3: "LM45",
    4: "PQR8",
    5: "7HGF",
    6: "Z9Y3",
    7: "K8M2",
    8: "WX45",
    9: "J7L9",
    10: "T3Q8"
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

/* ---------- LOGIN FUNCTION ---------- */
function login() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const captchaInput = document.getElementById("captchaInput").value;
    const message = document.getElementById("message");

    message.className = "error";

    if (!users[username]) {
        message.textContent = "Invalid email ID";
        return;
    }

    if (users[username].password !== password) {
        failed(username);
        return;
    }

    if (captchaValues[currentCaptcha] !== captchaInput) {
        failed(username);
        return;
    }

    message.className = "success";
    message.textContent = "Login Successful";
    showEquationDialog();
}

/* ---------- FAILED ATTEMPTS HANDLER ---------- */
function failed(email) {
    attempts++;
    loadCaptcha();

    if (attempts >= 3) {
        const body = encodeURIComponent(
            "Alert: Multiple failed login attempts detected."
        );
        window.location.href =
            `mailto:${email}?subject=Security Alert&body=${body}`;
    }

    document.getElementById("message").textContent =
        `Invalid credentials or CAPTCHA. Attempts left: ${3 - attempts}`;
}
let correctDecimal = 0;

/* Call this after login success */
function showEquationDialog() {
    document.querySelector(".login-box").style.display = "none";
    document.getElementById("equationDialog").classList.remove("hidden");

    generateEquation();
}

/* Generate equation */
function generateEquation() {
    const a = Math.floor(Math.random() * 10) + 1;
    const b = Math.floor(Math.random() * 10) + 1;

    correctDecimal = a + b;  // simple equation

    document.getElementById("equationText").textContent =
        `${a} + ${b} = ? (Enter answer in binary)`;
}

/* Check binary answer */
function checkEquation() {
    const userBinary = document.getElementById("binaryAnswer").value.trim();
    const message = document.getElementById("equationMsg");

    // Convert binary → decimal
    const userDecimal = parseInt(userBinary, 2);

    if (isNaN(userDecimal)) {
        message.textContent = "Invalid binary number ";
        return;
    }

    if (userDecimal === correctDecimal) {
        message.textContent = "Access Granted ";
        message.style.color = "lightgreen";
    } else {
        message.textContent = "Wrong answer Try again";
        message.style.color = "red";
    }
}

