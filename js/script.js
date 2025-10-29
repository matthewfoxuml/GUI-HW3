/* 
File: script.js
GUI Assignment: Creating a dynamic multiplication table
Matt Fox, UML CS, matthew_fox1@student.uml.edu
Date: October 26, 2025
Description: JS logic for creating a multiplcation table, and handling errors gracefully.
*/


document.getElementById("matrixForm").addEventListener("submit", function(e) {
  e.preventDefault(); // stops auto reload

  var rowStart = parseInt(document.getElementById("rowStart").value);
  var rowEnd = parseInt(document.getElementById("rowEnd").value);
  var columnStart = parseInt(document.getElementById("columnStart").value);
  var columnEnd = parseInt(document.getElementById("columnEnd").value);
  var error = document.getElementById("error");
  var container = document.getElementById("tableContainer");

  error.textContent = "";
  container.innerHTML = "";

  if (rowStart > rowEnd || columnStart > columnEnd) {
    error.textContent = "Error: Start value must be less than or equal to end value.";
    return;
  }
  if (rowStart < -50 || rowEnd > 50 || columnStart < -50 || columnEnd > 50) {
    error.textContent = "Error: Numbers must be between -50 and 50.";
    return;
  }
  if (isNaN(rowStart) || isNaN(rowEnd) || isNaN(columnStart) || isNaN(columnEnd)) {
    error.textContent = "Error: Please enter all numbers.";
    return;
  }



  var table = document.createElement("table");
  var headerRow = document.createElement("tr");
  var cornerCell = document.createElement("th");
  headerRow.appendChild(cornerCell); 

  for (var horizontalValue = rowStart; horizontalValue<=rowEnd; horizontalValue++) {
  var th = document.createElement("th");
  th.textContent = horizontalValue;
  headerRow.appendChild(th);
  }
  table.appendChild(headerRow);

  for (var verticalValue = columnStart; verticalValue<=columnEnd; verticalValue++) {
    var tr = document.createElement("tr");
    var sideHeader = document.createElement("th");
    sideHeader.textContent = verticalValue;
    tr.appendChild(sideHeader);

    for (var horizontalMultiplier = rowStart; horizontalMultiplier<=rowEnd; horizontalMultiplier++) {
      var td = document.createElement("td");
      td.textContent = verticalValue *horizontalMultiplier;
      tr.appendChild(td);
    }

    table.appendChild(tr);
  }
  container.appendChild(table);
}
);

