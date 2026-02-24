const navbar = document.getElementById("navbar");



window.addEventListener("scroll", () => {
    if (window.scrollY > 200) {
        navbar.style.top = "0px";
        navbar.classList.add("scrolled");
    } else {
        navbar.style.top = "-100px";
        navbar.classList.remove("scrolled");
    }
});


// SLIDER

const slidesContainer = document.querySelector(".slides");
const slidesElements = document.querySelectorAll(".slide");
const prev = document.querySelector(".prev");
const next = document.querySelector(".next");

let index = 0;

function updateSlide() {
  slidesContainer.style.transform = `translateX(-${index * 100}%)`;
  setTimeout(adjustHeight, 200);
}

function adjustHeight() {
  const activeImage = slidesElements[index].querySelector("img");
  slidesContainer.style.height = activeImage.clientHeight + "px";
}

if (next && prev) {

  next.addEventListener("click", () => {
    index++;
    if (index >= slidesElements.length) index = 0;
    updateSlide();
  });

  prev.addEventListener("click", () => {
    index--;
    if (index < 0) index = slidesElements.length - 1;
    updateSlide();
  });

}

window.addEventListener("load", adjustHeight);


