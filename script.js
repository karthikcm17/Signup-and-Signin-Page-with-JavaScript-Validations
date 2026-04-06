const nameRegex = /^[A-Za-z ]{3,}$/;
const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z]+\.[a-zA-Z]{2,}$/;
const phoneRegex = /^\d{10}$/;
const passwordRegex = /^[a-zA-Z0-9@#$%]{6,}$/;

const signupForm = document.getElementById("signupForm");

if (signupForm) {
    signupForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const name = document.getElementById("signupName").value.trim();
        const email = document.getElementById("signupEmail").value.trim();
        const phone = document.getElementById("signupPhone").value.trim();
        const location = document.getElementById("signupLocation").value.trim();
        const password = document.getElementById("signupPassword").value;
        const confirmPassword = document.getElementById("signupConfirmPassword").value;

        if (!nameRegex.test(name)) {
            alert("Name must be at least 3 letters.");
            return;
        }

        if (!emailRegex.test(email)) {
            alert("Invalid email.");
            return;
        }

        if (!phoneRegex.test(phone)) {
            alert("Invalid phone number.");
            return;
        }

        if (!location) {
            alert("Location required.");
            return;
        }

        if (!passwordRegex.test(password)) {
            alert("Password must include uppercase, lowercase, number & special character.");
            return;
        }

        if (password !== confirmPassword) {
            alert("Passwords do not match.");
            return;
        }

        const user = { name, email, phone, location, password };

        localStorage.setItem("user", JSON.stringify(user));

        alert("Signup successful!");
        window.location.href = "index.html";
    });
}

const loginBtn = document.getElementById("loginBtn");

if (loginBtn) {
    loginBtn.addEventListener("click", function () {

        const email = document.getElementById("loginEmail").value.trim();
        const password = document.getElementById("loginPassword").value;

        if (!emailRegex.test(email)) {
            alert("Enter valid email.");
            return;
        }

        if (!password) {
            alert("Enter password.");
            return;
        }

        const storedUser = JSON.parse(localStorage.getItem("user"));

        if (!storedUser) {
            alert("Please signup first.");
            return;
        }

        if (email === storedUser.email && password === storedUser.password) {
            localStorage.setItem("isLoggedIn", "true");
            window.location.href = "dashboard.html";
        } else {
            alert("Invalid credentials.");
        }
    });
}

if (window.location.pathname.includes("dashboard.html")) {

    const isLoggedIn = localStorage.getItem("isLoggedIn");

    if (!isLoggedIn) {
        alert("Login first!");
        window.location.href = "index.html";
    }

    const user = JSON.parse(localStorage.getItem("user"));

    if (user) {
        document.getElementById("displayName").innerText = user.name.toUpperCase();
        document.getElementById("profileName").innerText = user.name;
        document.getElementById("profileEmail").innerText = user.email;
        document.getElementById("profilePhone").innerText = user.phone;
        document.getElementById("profileLocation").innerText = user.location;
    }
}

function logout() {
    localStorage.removeItem("isLoggedIn");
    window.location.href = "index.html";
}