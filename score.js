
    let score = localStorage.getElementById("score");

    
    document.getElementById("score").innerHTML = score + " / 3";

    function restartQuiz() {
        window.location.href = "login.html";
    }