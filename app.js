
let slider = document.getElementById("slider");
let prev = document.getElementById("prev");
let next = document.getElementById("next");
let index = 0;
function showSlide(i) {
  let totalSlides = slider.children.length;
  index = (i + totalSlides) % totalSlides; 
  slider.style.transform = `translateX(-${index * 100}%)`;
}
prev.addEventListener("click", function () {
  showSlide(index - 1);
});

next.addEventListener("click", function () {
  showSlide(index + 1);
});


setInterval(function () {
  showSlide(index + 1);
}, 5000);
