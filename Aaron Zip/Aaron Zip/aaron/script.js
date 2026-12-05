// Read more buttons

// Get all the Read more buttons on the page
let toggleButtons = document.querySelectorAll(".toggle-button");

// Add a click event to each button
for (let i = 0; i < toggleButtons.length; i++) {

	toggleButtons[i].addEventListener("click", function () {

		// The extra info is the element right after the button
		let extraInfo = this.nextElementSibling;

		// Show it if it is hidden, hide it if it is showing
		if (extraInfo.style.display === "block") {
			extraInfo.style.display = "none";
			this.textContent = "Read more";
		} else {
			extraInfo.style.display = "block";
			this.textContent = "Show less";
		}
	});
}


// Quiz

// The correct answer for each question
let answers = ["b", "c", "a", "b", "c"];

// Get the button, the result paragraph and all the questions
let checkButton = document.getElementById("checkButton");
let quizResult = document.getElementById("quizResult");
let questions = document.querySelectorAll(".question");

// Check the answers when the button is clicked
checkButton.addEventListener("click", function () {

	// Start the score at zero
	let score = 0;

	// Go through each question one at a time
	for (let i = 0; i < questions.length; i++) {

		// Find the answer the user picked for this question
		let picked = document.querySelector("input[name='q" + (i + 1) + "']:checked");

		// Remove any old colours from the last check
		questions[i].classList.remove("correct", "wrong");

		// Add a point and colour it green if right, otherwise colour it red
		if (picked !== null && picked.value === answers[i]) {
			score = score + 1;
			questions[i].classList.add("correct");
		} else {
			questions[i].classList.add("wrong");
		}
	}

	// Show the score with a friendly message
	if (score === 5) {
		quizResult.textContent = "You got 5 out of 5. Perfect!";
	} else {
		quizResult.textContent = "You got " + score + " out of 5. Have another go!";
	}
});
