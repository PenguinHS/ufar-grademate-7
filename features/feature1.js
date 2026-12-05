// Feature 1
// Owner: Alexander
// What this feature does: Calculates the average of grades typed with commas.
//
// The user types grades separated by commas, for example: 14, 16, 12.5

// Step 1: find the HTML elements we need
const averageInput = document.getElementById("average-grades");
const averageButton = document.getElementById("average-button");
const averageResult = document.getElementById("average-result");

// Step 2: when the button is clicked, run calculateAverage
averageButton.addEventListener("click", calculateAverage);

function calculateAverage() {
  // Read the text from the input box (trim removes spaces at the start and end)
  const text = averageInput.value.trim();

  // If the box is empty, show an error and stop
  if (text === "") {
    averageResult.textContent = "Please enter one or more grades.";
    averageResult.className = "result error";
    return;
  }

  // Split the text into pieces at every comma: "14, 16" becomes ["14", " 16"]
  const parts = text.split(",");

  let sum = 0; // here we add up all the grades

  // Go through every piece one by one
  for (let i = 0; i < parts.length; i++) {
    const part = parts[i].trim();   // remove spaces around the piece
    const grade = Number(part);     // turn the text into a number

    // The piece is invalid if it is empty, not a number, below 0 or above 20
    if (part === "" || isNaN(grade) || grade < 0 || grade > 20) {
      averageResult.textContent = "Use valid grades from 0 to 20, separated by commas.";
      averageResult.className = "result error";
      return;
    }

    sum = sum + grade; // add this grade to the sum
  }

  // Average = sum divided by how many grades there are
  const average = sum / parts.length;

  // Show the result with 2 digits after the decimal point
  averageResult.textContent = "Average: " + average.toFixed(2) + " / 20";
  averageResult.className = "result success";
}
