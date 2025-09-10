// access element

const container = document.getElementById("myDiv");
const button = document.getElementById("myButton");

button.addEventListener('click', () => {
  container.textContent = "Nigeria!"
});