// ===== QUIZ - Edwin Tom =====
const answers = { q1: "a", q2: "b", q3: "c" };


// Get the form, result box and error message from the page
const quizForm = document.getElementById("quizForm");
const quizResult = document.getElementById("quizResult");
const quizError = document.getElementById("quizError");

// Runs when the Submit button is pressed
quizForm.onsubmit = function (event) {
	
	event.preventDefault();

	let score = 0;
	const total = Object.keys(answers).length;   

	// VALIDATION: make sure every question has an answer
	for (let question in answers) {
		const chosen = document.querySelector('input[name="' + question + '"]:checked');
		if (chosen === null) {
			quizError.textContent = "Please answer all " + total + " questions before submitting.";
			quizResult.textContent = "";
			return; 
		}
	}
	quizError.textContent = "";   

	// MARKING: check each answer and colour the question box
	for (let question in answers) {
		const chosen = document.querySelector('input[name="' + question + '"]:checked');
		const box = chosen.closest("fieldset");

		// Remove old colours if the quiz is submitted again
		box.classList.remove("correct", "incorrect");

		if (chosen.value === answers[question]) {
			score++;
			box.classList.add("correct");
		} else {
			
			box.classList.add("incorrect");
			
		}
	}

	//  percentage, rounded to a whole number
	const percent = Math.round((score / total) * 100);

	// Show the result on the page
	quizResult.textContent = "You scored " + score + " out of " + total + " (" + percent + "%)";

	
};