let changeBtn = document.getElementById("changeBtn");

changeBtn.addEventListener("click", () => {
  let randomColor = "#" + Math.floor(Math.random() * 16777215).toString(16);
  document.body.style.background = randomColor;
});
