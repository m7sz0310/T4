let index = 0;
const slides = document.querySelector(".slides");
const images = document.querySelectorAll(".slides img");

// Auto slide every 4s
setInterval(() => {
  index = (index + 1) % images.length;
  slides.style.transform = `translateX(${-index * 100}%)`;
}, 4000);

// Allow user click left or right on slider
document.querySelector(".slider").addEventListener("click", (e) => {
  const rect = e.target.getBoundingClientRect();
  const clickX = e.clientX - rect.left;
  const half = rect.width / 2;

  if (clickX < half) {
    // clicked left
    index = (index - 1 + images.length) % images.length;
  } else {
    // clicked right
    index = (index + 1) % images.length;
  }
  slides.style.transform = `translateX(${-index * 100}%)`;
});
