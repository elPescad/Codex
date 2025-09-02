let currentPage = 1;
let codex = [];
let book = {};

// Load codex from the server instead of localStorage
async function loadCodex() {
  try {
    const response = await fetch("http://localhost:3000/codex");
    codex = await response.json();

    // If there are published books, grab the latest one
    book = codex.length > 0 ? codex[codex.length - 1].content : {};
    console.log("Loaded book:", book);

    // Load first page once we’ve got the data
    loadPage(currentPage);
  } catch (err) {
    console.error("Failed to load codex:", err);
  }
}

const leftPageEl = document.getElementById("leftPage");
const rightPageEl = document.getElementById("rightPage");

function loadPage(pageNumber) {
  // Each "page" in your book has a left + right side
  const pageData = book[pageNumber];

  if (pageData) {
    leftPageEl.textContent = pageData.left || "";
    rightPageEl.textContent = pageData.right || "";
  } else {
    leftPageEl.textContent = "";
    rightPageEl.textContent = "";
  }
}

// Next button
document.getElementById("nextpagebutton").addEventListener("click", () => {
  currentPage++;
  loadPage(currentPage);
  alert("Going to page " + currentPage);
  leftButton.style.display = "inline-block";
});

// Previous button
document.getElementById("previouspagebutton").addEventListener("click", () => {
  if (currentPage > 1) {
    currentPage--;
    loadPage(currentPage);
    alert("Going back to page " + currentPage);

  }

  if(currentPage == 1) {
  leftButton.style.display = "none";
  } else {
    leftButton.style.display = "inline-block";
  }
});

// Show first page when Codex loads
// Show first page after fetching from server
loadCodex();
