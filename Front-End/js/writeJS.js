let p;
let currentPage = 1; 
let pages = JSON.parse(localStorage.getItem("pages")) || {}; // Store text for each page
const button = document.getElementById("postButton");
const container = document.getElementById("controls");
const leftButton = document.getElementById("previouspagebutton");
const leftTextarea = document.getElementById("leftPage");
const rightTextarea = document.getElementById("rightPage");

let yesButton = document.createElement("button");;

leftButton.style.display = "none";

function loadPage(pageNumber) {
  leftTextarea.value = pages[pageNumber]?.left || "";
  rightTextarea.value = pages[pageNumber]?.right || "";
}

function savePagesToStorage() {
  localStorage.setItem("pages", JSON.stringify(pages));
}

document.getElementById("leftPage").addEventListener("input", () => {
  // Save current page text
  pages[currentPage] = {
    left: leftTextarea.value,
    right: rightTextarea.value
  }
  savePagesToStorage();
  loadPage(currentPage);
});

document.getElementById("nextpagebutton").addEventListener("click", () => {
  currentPage++;
  loadPage(currentPage);
  alert("Going to page " + currentPage);
  leftButton.style.display = "inline-block";
});

document.getElementById("rightPage").addEventListener("input", () => {
  if (currentPage > 1) {
    pages[currentPage] = {
      left: leftTextarea.value,
      right: rightTextarea.value
    };
    savePagesToStorage();
    loadPage(currentPage);
  }
});

document.getElementById("previouspagebutton").addEventListener("click", () => {
  if(currentPage != 1) {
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

// Publish confirm toggle
document.getElementById("postButton").addEventListener("click", () => {  
  if(!p){
    p = document.createElement("p");
    p.textContent = "Are you sure you want to publish?";
    p.style.color = "red";
    p.style.display = "inline";
    p.style.fontWeight = "bold";

    yesButton.textContent = "YES";
    yesButton.style.display = "inline";

    document.getElementById("postButton").innerHTML = "NO";

    button.insertAdjacentElement("afterend", p);
    button.insertAdjacentElement("beforebegin", yesButton);
  } else {
    if(p.style.display === "none") {
      p.style.display = "inline";
      yesButton.style.display = "inline";
      document.getElementById("postButton").innerHTML = "NO";
    } else {
      document.getElementById("postButton").innerHTML = "Publish";
      p.style.display = "none";
      yesButton.style.display = "none";
    }
  }
});

// CHANGED: Publish sends data to server
yesButton.addEventListener("click", async () => {
  try {
    const response = await fetch("http://localhost:3000/codex", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: "Fart", // make dynamic later
        content: pages
      })
    });

    if (!response.ok) throw new Error("Failed to publish");

    alert("Book published to Codex!");

    // Reset draft
    pages = {};
    localStorage.removeItem("pages");
    currentPage = 1;
    loadPage(currentPage);

    // Reset Publish button UI
    document.getElementById("postButton").innerHTML = "Publish";
    p.style.display = "none";
    yesButton.style.display = "none";
  } catch (err) {
    console.error("Error publishing book:", err);
    alert("Failed to publish book, check server.");
  }
});

// Load initial blank page
loadPage(currentPage);
