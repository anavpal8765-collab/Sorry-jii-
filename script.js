const slides = document.querySelectorAll(".slide");
const video = document.getElementById("mainVideo");
let i = 0;

function show(n) {
  slides.forEach(s => s.classList.remove("active"));
  slides[n].classList.add("active");
}

show(0);

setTimeout(() => show(1), 5000);
setTimeout(() => show(2), 10000);
setTimeout(() => show(3), 15000);

setTimeout(() => {
  video.play();
  video.onended = () => show(4);
}, 15000);

function accept() {
  document.querySelector(".buttons").style.display = "none";
  document.getElementById("endMsg").classList.remove("hidden");
}