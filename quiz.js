function submitQuiz() {

    let score = 0;

    let answers = document.querySelectorAll('input[type="radio"]:checked');

    answers.forEach(answer => {
        if(answer.value === "correct"){
            score++;
        }
    });

    localStorage.setItem("score", score);

    window.location.href = "score.html";
}