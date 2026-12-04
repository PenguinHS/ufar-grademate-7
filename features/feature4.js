// Feature 4
// Owner: Alexander
// What this feature does: Tells the student if a course grade is enough to pass.
//
// Stage 1: basic comparison only. No checks for wrong input yet.
// If grade >= passing grade, the student passed.

// Find the HTML elements we need
const courseGradeInput = document.getElementById("course-grade");
const passingGradeInput = document.getElementById("passing-grade");
const passButton = document.getElementById("pass-button");
const passResult = document.getElementById("pass-result");

// When the button is clicked, run checkPassFail
passButton.addEventListener("click", checkPassFail);

function checkPassFail() {
  // Read both values and turn the text into numbers
  const grade = Number(courseGradeInput.value);
  const passing = Number(passingGradeInput.value);

  // Compare the grade with the passing grade
  if (grade >= passing) {
    passResult.textContent = "Passed! Grade: " + grade + " / 20";
  } else {
    passResult.textContent = "Not passed. Passing grade is " + passing + " / 20.";
  }
}
