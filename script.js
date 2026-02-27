const nav = document.querySelector(".nav-circle");
const cardStack = document.querySelector(".card-stack");

nav.addEventListener("click", toggleStack);

function toggleStack() {
  cardStack.classList.toggle("opened");
  nav.classList.toggle("opened");
}
