const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {
  document.body.classList.toggle("light");

  if (document.body.classList.contains("light")) {
    themeBtn.textContent = "☀️";
  } else {
    themeBtn.textContent = "🌙";
  }
});

window.addEventListener("load", function () {
  const loader = document.getElementById("loader");

  setTimeout(function () {
    loader.classList.add("hide");
  }, 1200);
});
const spotlight = document.querySelector(".spotlight");

document.addEventListener("mousemove", function (e) {
  spotlight.style.left = e.clientX + "px";
  spotlight.style.top = e.clientY + "px";
});
const typeName = document.getElementById("typeName");
const nameText = "Leenah";
let nameIndex = 0;

typeName.textContent = "";

function writeName() {
  if (nameIndex < nameText.length) {
    typeName.textContent += nameText.charAt(nameIndex);
    nameIndex++;
    setTimeout(writeName, 150);
  }
}

window.addEventListener("load", function () {
  setTimeout(writeName, 1400);
});