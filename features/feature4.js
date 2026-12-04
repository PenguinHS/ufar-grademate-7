// Feature 4
// Owner: Alexander
// What this feature does: Tells the student if a course grade is enough to pass.
//
// The student enters a course grade and a passing grade (usually 10).
// If grade >= passing grade, the student passed.

// Step 1: find the HTML elements we need
const courseGradeInput = document.getElementById("course-grade");
const passingGradeInput = document.getElementById("passing-grade");
const passButton = document.getElementById("pass-button");
const passResult = document.getElementById("pass-result");

// Step 2: when the button is clicked, run checkPassFail
passButton.addEventListener("click", checkPassFail);

function checkPassFail() {
  // Read both values as text first, so we can detect empty boxes
  const gradeText = courseGradeInput.value.trim();
  const passingText = passingGradeInput.value.trim();

  // If any box is empty, show an error and stop
  if (gradeText === "" || passingText === "") {
    passResult.textContent = "Enter both grades as numbers from 0 to 20.";
    passResult.className = "result error";
    return;
  }

  // Turn the text into numbers
  const grade = Number(gradeText);
  const passing = Number(passingText);

  // Both numbers must be valid and between 0 and 20
  if (isNaN(grade) || isNaN(passing) ||
      grade < 0 || grade > 20 || passing < 0 || passing > 20) {
    passResult.textContent = "Enter both grades as numbers from 0 to 20.";
    passResult.className = "result error";
    return;
  }

  // Compare the grade with the passing grade
  if (grade >= passing) {
    passResult.textContent = "Passed! Grade: " + grade.toFixed(2) + " / 20";
    passResult.className = "result success";
  } else {
    passResult.textContent = "Not passed. Passing grade is " + passing.toFixed(2) + " / 20.";
    passResult.className = "result error";
  }
}
