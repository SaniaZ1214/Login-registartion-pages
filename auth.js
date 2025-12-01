function togglePassword(id) {
    let input = document.getElementById(id);
    input.type = input.type === "password" ? "text" : "password";
}

function register() {
    let email = document.getElementById("regEmail").value;
    let password = document.getElementById("regPassword").value;
    let msg = document.getElementById("regMsg");

    if (password.length < 6) {
        msg.innerText = "Password too weak";
        return;
    }

    localStorage.setItem("user", JSON.stringify({ email, password }));
    msg.innerText = "Registered Successfully!";
}

function login() {
    let email = document.getElementById("loginEmail").value;
    let password = document.getElementById("loginPassword").value;
    let msg = document.getElementById("loginMsg");

    let user = JSON.parse(localStorage.getItem("user"));

    if (!user || user.email !== email || user.password !== password) {
        msg.innerText = "Invalid Credentials";
        return;
    }

    msg.innerText = "Login Successful!";
}
