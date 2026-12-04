// Feature 3
// Owner: Hrant
// What this feature does: Calculates the grade needed on the final exam to reach a target course grade.
//
// Course grade = current * (1 - w) + final * w     (w = final exam weight, e.g. 0.4)
// We want the course grade to be equal to the target, so we solve for "final":
// final = (target - current * (1 - w)) / w

// Step 1: find the HTML elements we need
const currentInput = document.getElementById("current-average");
const weightInput = document.getElementById("final-weight");
const targetInput = document.getElementById("target-grade");
const finalButton = document.getElementById("final-button");
const finalResult = document.getElementById("final-result");

// Step 2: when the button is clicked, run calculateFinalGrade
finalButton.addEventListener("click", calculateFinalGrade);

function calculateFinalGrade() {
  // Read the three values as text first, so we can detect empty boxes
  const currentText = currentInput.value.trim();
  const weightText = weightInput.value.trim();
  const targetText = targetInput.value.trim();

  // If any box is empty, show an error and stop
  if (currentText === "" || weightText === "" || targetText === "") {
    finalResult.textContent = "Please fill in all three fields.";
    finalResult.className = "result error";
    return;
  }

  // Turn the text into numbers
  const current = Number(currentText);
  const weightPercent = Number(weightText);
  const target = Number(targetText);

  // Grades must be from 0 to 20, weight must be from 1 to 100
  if (isNaN(current) || current < 0 || current > 20 ||
      isNaN(target) || target < 0 || target > 20 ||
      isNaN(weightPercent) || weightPercent < 1 || weightPercent > 100) {
    finalResult.textContent = "Enter grades from 0–20 and a final weight from 1–100%.";
    finalResult.className = "result error";
    return;
  }

  // Convert percent to a fraction: 40 becomes 0.4
  const w = weightPercent / 100;

  // The formula from the top of the file
  const needed = (target - current * (1 - w)) / w;

  if (needed > 20) {
    // Even a perfect 20 on the final is not enough
    finalResult.textContent = "You would need " + needed.toFixed(2) + " / 20, which is above the maximum.";
    finalResult.className = "result error";
  } else if (needed <= 0) {
    // Target is already reached, even with 0 on the final
    finalResult.textContent = "You have already reached this target, even with 0 on the final.";
    finalResult.className = "result success";
  } else {
    finalResult.textContent = "Required final grade: " + needed.toFixed(2) + " / 20";
    finalResult.className = "result success";
  }
}
