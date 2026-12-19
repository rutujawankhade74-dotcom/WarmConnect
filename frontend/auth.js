
const API_URL = "http://localhost:5000/api/auth";

// Get HTML elements
const loginTab = document.getElementById("loginTab");
const registerTab = document.getElementById("registerTab");

const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");

const authMessage = document.getElementById("authMessage");

// Switch to Login
loginTab.addEventListener("click", () => {
    loginForm.style.display = "block";
    registerForm.style.display = "none";
    authMessage.textContent = "";
});

// Switch to Register
registerTab.addEventListener("click", () => {
    loginForm.style.display = "none";
    registerForm.style.display = "block";
    authMessage.textContent = "";
});

// Register User
registerForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("registerName").value.trim();
    const email = document.getElementById("registerEmail").value.trim();
    const password = document.getElementById("registerPassword").value;
    const role = document.getElementById("registerRole").value;

    try {
        authMessage.textContent = "Registering...";

        const response = await fetch(`${API_URL}/register`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name,
                email,
                password,
                role
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Registration failed");
        }

        authMessage.textContent = "Registration successful! Please login.";

        registerForm.reset();

        loginForm.style.display = "block";
        registerForm.style.display = "none";

    } catch (error) {
        authMessage.textContent = error.message;
    }
});

// Login User
loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;
    const selectedRole = document.getElementById("loginRole").value;

    try {
        authMessage.textContent = "Logging in...";

        const response = await fetch(`${API_URL}/login`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email,
                password
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Login failed");
        }

        if (data.user.role !== selectedRole) {
            throw new Error("Please select the correct account type.");
        }

        // Save login information
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));

        authMessage.textContent = "Login successful!";

        // Redirect according to role
        if (data.user.role === "donor") {
            window.location.href = "donor-dashboard.html";
        } 
        else if (data.user.role === "ngo") {
            window.location.href = "ngo-dashboard.html";
        }

    } catch (error) {
        authMessage.textContent = error.message;
    }
});
