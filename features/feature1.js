// Feature 1
// Owner: Alexander
// What this feature does: Calculates the average of grades typed with commas.
//
// Stage 1: basic calculation only. No checks for wrong input yet.
// The user types grades separated by commas, for example: 14, 16, 12.5

// Find the HTML elements we need
const averageInput = document.getElementById("average-grades");
const averageButton = document.getElementById("average-button");
const averageResult = document.getElementById("average-result");

// When the button is clicked, run calculateAverage
averageButton.addEventListener("click", calculateAverage);

function calculateAverage() {
  // Read the text from the input box
  const text = averageInput.value;

  // Split the text at every comma: "14, 16" becomes ["14", " 16"]
  const parts = text.split(",");

  let sum = 0; // here we add up all the grades

  // Go through every piece one by one
  for (let i = 0; i < parts.length; i++) {
    const grade = Number(parts[i]); // turn the text into a number
    sum = sum + grade;
  }

  // Average = sum divided by how many grades there are
  const average = sum / parts.length;

  // Show the result with 2 digits after the decimal point
  averageResult.textContent = "Average: " + average.toFixed(2) + " / 20";
}

