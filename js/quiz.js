const correctAnswers = {
  q1: ["B"],
  q2: ["A", "B", "D"],
  q3: ["C"],
  q4: ["A", "B", "C", "D"],
  q5: ["B"],
  q6: ["A", "B", "C", "E"],
  q7: ["B"],
  q8: ["B"],
  q9: ["A", "B", "C", "D"],
  q10: ["B"],
  q11: ["A"],
  q12: ["A", "B", "C", "D"],
  q13: ["B"],
  q14: ["A", "B", "C", "D", "E"],
  q15: ["B"]
};

const quizForm = document.querySelector("#quiz-form");
const quizResult = document.querySelector("#quiz-result");

if (quizForm && quizResult) {
  quizForm.addEventListener("submit", (event) => {
    event.preventDefault();

    Object.keys(correctAnswers).forEach((name) => {
      const fieldset = quizForm.querySelector(`input[name="${name}"]`).closest("fieldset");
      fieldset.classList.remove("correct", "incorrect");
      const previousFeedback = fieldset.querySelector(".question-feedback");
      if (previousFeedback) {
        previousFeedback.remove();
      }
    });

    const unanswered = Object.keys(correctAnswers).find(
      (name) => quizForm.querySelectorAll(`input[name="${name}"]:checked`).length === 0
    );

    if (unanswered) {
      quizResult.innerHTML = `<p>Please answer question ${unanswered.slice(1)} before submitting.</p>`;
      quizResult.hidden = false;
      quizForm.querySelector(`input[name="${unanswered}"]`).focus();
      return;
    }

    let score = 0;

    Object.entries(correctAnswers).forEach(([name, answers]) => {
      const selectedAnswers = Array.from(
        quizForm.querySelectorAll(`input[name="${name}"]:checked`),
        (input) => input.value
      ).sort();
      const expectedAnswers = [...answers].sort();
      const isCorrect = selectedAnswers.length === expectedAnswers.length
        && selectedAnswers.every((answer, index) => answer === expectedAnswers[index]);
      const fieldset = quizForm.querySelector(`input[name="${name}"]`).closest("fieldset");
      const correctLabels = answers.map((answer) => {
        const input = quizForm.querySelector(`input[name="${name}"][value="${answer}"]`);
        const label = input && input.closest("label");
        return label ? label.textContent.trim() : answer;
      });
      const questionFeedback = document.createElement("p");
      questionFeedback.className = "question-feedback";
      questionFeedback.textContent = isCorrect
        ? `Correct. Answer: ${correctLabels.join(" | ")}`
        : `Incorrect. Correct answer(s): ${correctLabels.join(" | ")}`;
      fieldset.classList.add(isCorrect ? "correct" : "incorrect");
      fieldset.appendChild(questionFeedback);

      if (isCorrect) {
        score += 1;
      }
    });

    const questionCount = Object.keys(correctAnswers).length;
    const feedback = score >= 12 ? "Excellent work!" : score >= 9 ? "Good result!" : "Keep learning and try again!";

    quizResult.innerHTML = `
      <h2>Score: ${score}/${questionCount}</h2>
      <p>${feedback}</p>
    `;
    quizResult.hidden = false;
    quizResult.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

function refresh(){
  location.hash = 'quiz-form';
  location.reload();  
}
 
