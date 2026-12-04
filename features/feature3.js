// Feature 3
// Owner: Hrant
// What this feature does: Calculates the grade needed on the final exam to reach a target course grade.
//
// Stage 1: basic calculation only. No checks for wrong input yet.
//
// Course grade = current * (1 - w) + final * w     (w = final exam weight, e.g. 0.4)
// We want the course grade to be equal to the target, so we solve for "final":
// final = (target - current * (1 - w)) / w

// Find the HTML elements we need
const currentInput = document.getElementById("current-average");
const weightInput = document.getElementById("final-weight");
const targetInput = document.getElementById("target-grade");
const finalButton = document.getElementById("final-button");
const finalResult = document.getElementById("final-result");

// When the button is clicked, run calculateFinalGrade
finalButton.addEventListener("click", calculateFinalGrade);

function calculateFinalGrade() {
  // Read the three values and turn the text into numbers
  const current = Number(currentInput.value);
  const weightPercent = Number(weightInput.value);
  const target = Number(targetInput.value);

  // Convert percent to a fraction: 40 becomes 0.4
  const w = weightPercent / 100;

  // The formula from the top of the file
  const needed = (target - current * (1 - w)) / w;

  // Show the result with 2 digits after the decimal point
  finalResult.textContent = "Required final grade: " + needed.toFixed(2) + " / 20";
}
