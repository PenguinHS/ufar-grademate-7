// Feature - 2
// Owner-Tigran
// What this feature does: Calculates a weighted average from grades and their coefficients.
//
// Stage 1: basic calculation with two rows. No checks, no "Add grade" button yet.
//
// Each row has a grade and a coefficient (how important the grade is).
// Weighted average = (grade1*coef1 + grade2*coef2 + ...) / (coef1 + coef2 + ...)

// Find the HTML elements we need
const weightedButton = document.getElementById("weighted-button");
const weightedResult = document.getElementById("weighted-result");

// When the button is clicked, run calculateWeightedAverage
weightedButton.addEventListener("click", calculateWeightedAverage);

function calculateWeightedAverage() {
  // Get ALL grade boxes and ALL coefficient boxes (one of each per row)
  const gradeBoxes = document.querySelectorAll(".weighted-grade");
  const coefBoxes = document.querySelectorAll(".weighted-coefficient");

  let total = 0;       // sum of grade * coefficient
  let totalWeight = 0; // sum of coefficients

  // Go through the rows one by one
  for (let i = 0; i < gradeBoxes.length; i++) {
    const grade = Number(gradeBoxes[i].value);
    const coef = Number(coefBoxes[i].value);

    total = total + grade * coef;
    totalWeight = totalWeight + coef;
  }

  const weightedAverage = total / totalWeight;

  weightedResult.textContent = "Weighted average: " + weightedAverage.toFixed(2) + " / 20";
}
