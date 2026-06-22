function checkAuth() {

    if (localStorage.getItem("loggedIn") !== "true") {

        window.location.href = "login.html";
    }
}

function logout() {

    localStorage.clear();

    window.location.href = "login.html";
}