// 1. Selects 'title' and toggles text color between red and blue
function changeTitleColor() {
  const title = document.getElementById("title");
  title.style.color = title.style.color === "red" ? "blue" : "red";
}

// 2. Selects 'message' and updates its text content
function changeMessageText() {
  const message = document.getElementById("message");
  message.textContent = "The text has been successfully changed!";
}

// 3. Selects 'date' and displays the current date and time
function showDateTime() {
  const dateParagraph = document.getElementById("date");
  dateParagraph.textContent = new Date().toLocaleString();
}

// 4. Selects 'num1' and 'num2', calculates their sum, and displays the result
function calculateSum() {
  const num1Val = parseFloat(document.getElementById("num1").value) || 0;
  const num2Val = parseFloat(document.getElementById("num2").value) || 0;
  const sum = num1Val + num2Val;
  document.getElementById("result").textContent = "Sum: " + sum;
}

// 5. Selects 'box' and changes its background color
function changeBoxColor() {
  const box = document.getElementById("box");
  box.style.backgroundColor =
    box.style.backgroundColor === "lightcoral" ? "skyblue" : "lightcoral";
}