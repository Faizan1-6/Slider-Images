let images = [
  "detailed-shot-of-ripples-at-sunset-free-image.webp",
  "images (1).jpeg",
  "images.jpeg",
  "photo-masthead-375-BoK_p8LG.webp"
];

let index = 0;
let slide = document.getElementById("slide");
let nextBtn = document.getElementById("next");
let prevBtn = document.getElementById("prev");

nextBtn.addEventListener("click", function () {
  index++;
  if (index >= images.length) {
    index = 0;
  }
  slide.src = images[index];
});

prevBtn.addEventListener("click", function () {
  index--;
  if (index < 0) {
    index = images.length - 1;
  }
  slide.src = images[index];
});
