function login() {
    let username = document.getElementById("username").value;
    let email = document.getElementById("userid").value;
    let password = document.getElementById("userpass").value;

    if (username === "" || email === "" || password === "") {
        alert("Please fill all fields");
        return;
    }

    window.location.href = "quiz.html";
}

