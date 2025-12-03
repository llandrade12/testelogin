const USERS = {
    admin: { senha: "123", role: "admin" },
    cadastro: { senha: "123", role: "cadastro" },
    conciliacao: { senha: "123", role: "conciliacao" }
};

function login(event) {
    event.preventDefault();

    const user = document.getElementById("username").value.trim();
    const pass = document.getElementById("password").value.trim();
    const errorBox = document.getElementById("login-error");

    if (!USERS[user] || USERS[user].senha !== pass) {
        errorBox.style.display = "block";
        return;
    }

    localStorage.setItem("espartano_user", user);
    localStorage.setItem("espartano_role", USERS[user].role);

    window.location.href = "index.html";
}

function isLoggedIn() {
    return localStorage.getItem("espartano_user") !== null;
}

function checkPermission(allowedRoles) {
    const role = localStorage.getItem("espartano_role");

    if (!role || !allowedRoles.includes(role)) {
        alert("Acesso negado!");
        window.location.href = "login.html";
    }
}
