// Opens and closes the menu on phones.
var btn = document.getElementById("menu-btn");
var nav = document.getElementById("nav");
if (btn && nav) {
  btn.addEventListener("click", function () {
    nav.classList.toggle("open");
  });
}
