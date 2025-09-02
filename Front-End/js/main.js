const bookImg = document.getElementById("book");
const writeImg = document.getElementById("write");
const chatImg = document.getElementById("chat");

bookImg.addEventListener("mouseenter", () =>{
    bookImg.src = "images/CodexOpen.png";
});

bookImg.addEventListener("mouseleave", () =>{
    bookImg.src = "images/Codex.png";
})

writeImg.addEventListener("mouseenter", () => {
    writeImg.src = "images/WriteOpen.png";
})

writeImg.addEventListener("mouseleave", () => {
    writeImg.src = "images/Write.png"
})