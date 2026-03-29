document.getElementById('quiz-form').addEventListener('submit', function(event) {
    event.preventDefault();

    let totalQuestions = 10;
    let score = 0;

    for (let i = 1; i <= totalQuestions; i++) {
        const answer = document.querySelector(`input[name="q${i}"]:checked`);
        if (answer && answer.value === 'correct') {
            score++;
        }

        if (!answer) {
            alert(`Вы не ответили на вопрос ${i}`);
            return;
        }
    }

    let percentage = (score / totalQuestions) * 100;

    document.getElementById('result').innerText =
        `Вы ответили правильно на ${percentage}% вопросов. (${score} из ${totalQuestions})`;
});