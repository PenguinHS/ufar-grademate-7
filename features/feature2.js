// Feature 2
// Owner: Tigran
// What this feature does: Calculates a weighted average from grades and their coefficients.
//
// Each row has a grade and a coefficient (how important the grade is).
// Weighted average = (grade1*coef1 + grade2*coef2 + ...) / (coef1 + coef2 + ...)

// Step 1: find the HTML elements we need
const weightedRows = document.getElementById("weighted-rows");
const addRowButton = document.getElementById("add-weighted-row");
const weightedButton = document.getElementById("weighted-button");
const weightedResult = document.getElementById("weighted-result");

// Step 2: connect the buttons to their functions
addRowButton.addEventListener("click", addWeightedRow);
weightedButton.addEventListener("click", calculateWeightedAverage);

// Adds one new empty row (grade + coefficient) to the page
function addWeightedRow() {
  const row = document.createElement("div"); // make a new <div>
  row.className = "grade-row";               // give it the same style as other rows

  // put the two input boxes inside the new row
  row.innerHTML =
    '<label>Grade <input class="weighted-grade" type="number" min="0" max="20" step=".1"></label>' +
    '<label>Coefficient <input class="weighted-coefficient" type="number" min=".01" step=".1" value="1"></label>';

  weightedRows.appendChild(row); // add the row to the page
}

function calculateWeightedAverage() {
  // Get ALL grade boxes and ALL coefficient boxes (one of each per row)
  const gradeBoxes = document.querySelectorAll(".weighted-grade");
  const coefBoxes = document.querySelectorAll(".weighted-coefficient");

  let total = 0;       // sum of grade * coefficient
  let totalWeight = 0; // sum of coefficients

  // Go through the rows one by one
  for (let i = 0; i < gradeBoxes.length; i++) {
    const gradeText = gradeBoxes[i].value.trim();
    const coefText = coefBoxes[i].value.trim();

    // Row is completely empty: skip it
    if (gradeText === "" && coefText === "") {
      continue;
    }

    const grade = Number(gradeText);
    const coef = Number(coefText);

    // Check the row: both filled, grade between 0 and 20, coefficient above 0
    if (gradeText === "" || coefText === "" || isNaN(grade) || isNaN(coef) ||
        grade < 0 || grade > 20 || coef <= 0) {
      weightedResult.textContent = "Complete each row with a grade (0–20) and a positive coefficient.";
      weightedResult.className = "result error";
      return;
    }

    total = total + grade * coef;
    totalWeight = totalWeight + coef;
  }

  // If every row was empty, there is nothing to calculate
  if (totalWeight === 0) {
    weightedResult.textContent = "Enter at least one grade and coefficient.";
    weightedResult.className = "result error";
    return;
  }

  const weightedAverage = total / totalWeight;

  weightedResult.textContent = "Weighted average: " + weightedAverage.toFixed(2) + " / 20";
  weightedResult.className = "result success";
}
