// let linkedList = [];

// function renderList(highlightIndex = -1) {
//   const container = document.getElementById("listContainer");
//   container.innerHTML = "";

//   linkedList.forEach((value, i) => {
//     const node = document.createElement("div");
//     node.className = "node";

//     if (i === highlightIndex) node.style.background = "#2a9d8f";

//     node.innerHTML = `
//       <div class="node-value">${value}</div>
//       ${i < linkedList.length - 1 ? '<div class="arrow"></div>' : ""}
//     `;

//     container.appendChild(node);
//   });
// }

// function insertAtEnd() {
//   const input = document.getElementById("valueInput");
//   const value = input.value.trim();
//   if (!value) return alert("Enter a value!");
//   linkedList.push(value);
//   input.value = "";
//   renderList();
// }

// function deleteFromEnd() {
//   if (linkedList.length === 0) return alert("List is empty!");
//   linkedList.pop();
//   renderList();
// }

// function searchNode() {
//   const input = document.getElementById("valueInput");
//   const value = input.value.trim();
//   if (!value) return alert("Enter a value to search!");

//   let foundIndex = linkedList.indexOf(value);

//   if (foundIndex === -1) {
//     alert("Value not found!");
//     renderList();
//   } else {
//     renderList(foundIndex);
//   }
// }

// function deleteAtPosition() {
//   const positionInput = document.getElementById("positionInput");
//   let pos = parseInt(positionInput.value);

//   if (isNaN(pos) || pos < 1 || pos > linkedList.length) {
//     alert("Enter a valid position!");
//     return;
//   }

//   linkedList.splice(pos - 1, 1);
//   positionInput.value = "";
//   renderList();
// }
