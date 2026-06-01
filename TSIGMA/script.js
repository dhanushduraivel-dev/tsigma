 const hamburger = document.getElementById("hamburger");
  const navbar = document.getElementById("navbar");

  hamburger.addEventListener("click", () => {
    navbar.classList.toggle("active");
  });

const slider = document.querySelector(".blog-cards");
const dots = document.querySelectorAll(".dot");
const cards = document.querySelectorAll(".blog-card");

slider.addEventListener("scroll", () => {
  const cardWidth = cards[0].offsetWidth + 24;
  const index = Math.round(slider.scrollLeft / cardWidth);

  dots.forEach(dot => dot.classList.remove("active"));
  if (dots[index]) dots[index].classList.add("active");
});


dots.forEach((dot, index) => {
  dot.addEventListener("click", () => {
    slider.scrollTo({
      left: index * (cards[0].offsetWidth + 24),
      behavior: "smooth"
    });
  });
});


