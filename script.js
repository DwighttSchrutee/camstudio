const btn = document.getElementById("menu-btn");

const menu = document.getElementById("menu");

btn.addEventListener("click", () => {
  btn.classList.toggle("open");
  menu.classList.toggle("flex");
  menu.classList.toggle("hidden");
});

// <!-----toggle finds the Element,if found,remove it,otherwise adds it----!>
